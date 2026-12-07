"""Prepare shortened Nextoper notes and publish their PDFs to the existing Notes catalog."""

from __future__ import annotations

import argparse
import asyncio
import hashlib
import html
import json
import re
import sys
from collections import Counter
from collections.abc import Iterator
from datetime import UTC, date, datetime, timedelta
from pathlib import Path
from urllib.parse import urlsplit

FRONTEND = Path(__file__).resolve().parents[1]
BACKEND = FRONTEND.with_name("notes-and-papers-backend-repo")
MANIFEST = FRONTEND / "src" / "content" / "school-notes" / "class-10.json"
KEY_ROOT = "notes/cbse/class-10/"
SUBJECTS = {
    "mathematics": "Mathematics",
    "science": "Science",
    "social-science": "Social Science",
    "english": "English",
    "hindi": "Hindi",
}
ALLOWED = {
    "p",
    "br",
    "strong",
    "b",
    "em",
    "i",
    "sub",
    "sup",
    "ul",
    "ol",
    "li",
    "table",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "th",
    "td",
}
DISCARD = {"script", "style", "blockquote", "iframe", "figure", "form", "svg", "button"}
EXTRAS = re.compile(
    r"\b(table of contents|mcqs?|pdf|sign[- ]?up|previous year|free download)\b|"
    r"मुफ़्त पीडीएफ|विषय-सूची",
    re.I,
)
RECAP = re.compile(
    r"quick revision|त्वरित पुनरावृत्ति|revise .{0,75}(fast|quickly|before)|revise fog|night before", re.I
)
OVERVIEW = re.compile(r"chapter overview|पाठ परिचय|chapter \d+ overview|^what is .{0,85} about\??$", re.I)
CORE = re.compile(
    r"important topics and concepts|important points|मुख्य बिंदु|"
    r"detailed summary|story summary|what is the summary|summary of|:\s*summary|"
    r"summary, step by step|feet summary|सारांश",
    re.I,
)
SUPPLEMENT = re.compile(
    r"^(?:key equations|key formulas|important formulas|important definitions|"
    r"solved examples|important dates|map work|word meanings|शब्दार्थ|"
    r"काव्य-सौंदर्य|themes?|character analysis|character sketches|"
    r"which poetic devices|what are the (?:main )?themes|"
    r"what do .{0,60} symbolise|who are the (?:main |key )?characters)",
    re.I,
)


def words(value: str) -> int:
    return len(html.unescape(re.sub(r"<[^>]+>", " ", value)).split())


def safe_markup(node) -> str:
    from bs4 import Comment, NavigableString

    if isinstance(node, Comment):
        return ""
    if isinstance(node, NavigableString):
        return html.escape(str(node), quote=False)
    if node.name in DISCARD:
        return ""
    content = "".join(safe_markup(child) for child in node.children)
    if node.name == "br":
        return "<br>"
    if node.name in ALLOWED:
        return f"<{node.name}>{content}</{node.name}>"
    return content


def source_sections(soup, recover_malformed: bool) -> Iterator[tuple[str, list[str]]]:
    body = soup.select_one(".entry-content")
    if body is None:
        raise ValueError("Missing article body")
    scope = soup if recover_malformed else body
    tags = scope.select("h1, h2, h3, h4, h5, p, table, ul, ol")
    hlevel = 3 if not recover_malformed and len(body.find_all("h2")) <= 1 else 2
    heading = ""
    blocks = []
    for tag in tags:
        if tag.find_parent(["p", "ul", "ol", "table", *DISCARD]):
            continue
        if tag.name.startswith("h"):
            value = tag.get_text(" ", strip=True)
            if not value:
                continue
            if recover_malformed and re.match(r"Frequently Asked|Your are NEXTOPER", value, re.I):
                break
            if int(tag.name[1]) <= hlevel:
                if heading and blocks:
                    yield heading, blocks
                heading, blocks = value, []
            elif heading and not EXTRAS.search(value):
                blocks.append(f"<h3>{html.escape(value)}</h3>")
            continue
        value = tag.get_text(" ", strip=True)
        if not heading or not value or EXTRAS.search(value):
            continue
        blocks.append(safe_markup(tag))
    if heading and blocks:
        yield heading, blocks


def take(blocks: list[str], budget: int) -> list[str]:
    selected = []
    waiting_heading = ""
    used = 0
    for block in blocks:
        if block.startswith("<h3>"):
            waiting_heading = block
            continue
        count = words(block) + words(waiting_heading)
        if used + count > budget:
            waiting_heading = ""
            continue
        if waiting_heading:
            selected.append(waiting_heading)
            waiting_heading = ""
        selected.append(block)
        used += count
    return selected


def make_sections(soup, entry: dict) -> list[dict[str, str]]:
    source_slug = urlsplit(entry["url"]).path.strip("/")
    sections = list(source_sections(soup, source_slug == "class-10-english-how-to-tell-wild-animals-notes"))
    pools: dict[str, list[str]] = {"overview": [], "concepts": [], "examples": [], "revision": []}
    for heading, blocks in sections:
        if EXTRAS.search(heading) or re.search(
            r"frequently asked|questions and answers|exam tips|निष्कर्ष", heading, re.I
        ):
            continue
        if RECAP.search(heading):
            pools["revision"].extend(blocks)
        elif CORE.search(heading):
            pools["concepts"].extend(blocks)
        elif OVERVIEW.search(heading):
            pools["overview"].extend(blocks)
        elif SUPPLEMENT.search(heading):
            pools["examples"].extend(blocks)
    if not pools["concepts"]:
        pools["concepts"] = pools["examples"]
        pools["examples"] = []
    headings = (
        ("पाठ परिचय", "मुख्य बिंदु", "शब्दार्थ और उदाहरण", "त्वरित पुनरावृत्ति")
        if entry["subject"] == "hindi"
        else ("Chapter overview", "Key concepts", "Examples and key terms", "Quick revision")
    )
    selected = []
    for (key, blocks), title, limit in zip(pools.items(), headings, (110, 430, 180, 135), strict=True):
        body = "".join(take(blocks, limit))
        if body:
            selected.append({"id": key, "heading": title, "html": body})
    return selected


def prepare(source_dir: Path) -> None:
    from bs4 import BeautifulSoup

    entries = json.loads((source_dir / "index.json").read_text(encoding="utf-8"))
    notes = []
    counts = []
    subjects = Counter()
    for entry in entries:
        source_slug = urlsplit(entry["url"]).path.strip("/")
        if source_slug.startswith("class-9-"):
            print(f"Skipped out-of-scope source: {entry['url']}")
            continue
        soup = BeautifulSoup((source_dir / f"{source_slug}.html").read_text(encoding="utf-8"), "html.parser")
        subject = entry["subject"]
        subject_name = SUBJECTS[subject]
        title = re.sub(r"^\d+\s*:\s*", "", entry["label"]).strip()
        title = re.sub(r"\s{2,}", " ", title)
        if subject == "hindi":
            title = re.sub(r"\s+\([A-Za-z].*\)$", "", title)
        group = entry["group"]
        book = group.split(" - ", 1)[-1].replace(" Notes & Summary", "")
        if subject == "english" and "First Flight Prose" in book:
            book = "First Flight Prose"
        if not book.startswith(("First Flight", "Footprints")) and group == book:
            book = ""
        slug = "cbse-class-10-" + re.sub(r"^(?:cbse-)?class-10-", "", source_slug)
        slug = re.sub(r"-(?:pdf-notes|notes|note)$", "", slug)
        if subject == "english":
            slug = "cbse-class-10-english-" + re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
        description = (
            f"कक्षा 10 के लिए {title} के संक्षिप्त NCERT-आधारित नोट्स और पुनरावृत्ति बिंदु।"
            if subject == "hindi"
            else f"Revise {title} with concise NCERT-aligned CBSE Class 10 {subject_name} notes and key points."
        )
        published = soup.select_one('meta[property="article:published_time"]')
        published_date = published.get("content", "")[:10] if published else ""
        sections = make_sections(soup, entry)
        count = sum(words(section["html"]) for section in sections)
        if count < 120 or len(sections) < 2:
            raise ValueError(
                f"Review insufficient source content for {slug}: {count} words, {len(sections)} sections"
            )
        counts.append((count, slug))
        subjects[subject] += 1
        notes.append(
            {
                "slug": slug,
                "subject": subject,
                "book": book,
                "title": title,
                "description": description,
                "language": "hi-IN" if subject == "hindi" else "en-IN",
                "sourceUrl": entry["url"],
                "datePublished": published_date or date.today().isoformat(),
                "dateModified": date.today().isoformat(),
                "sections": sections,
            }
        )
    if len({note["slug"] for note in notes}) != len(notes):
        raise ValueError("Chapter slugs collide")
    MANIFEST.write_text(json.dumps(notes, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Prepared {len(notes)} notes: {dict(subjects)}")
    print(f"Word range: {min(counts)} to {max(counts)}")


def make_pdf(note: dict) -> tuple[bytes, int]:
    import fitz

    title = html.escape(note["title"])
    lang = note["language"]
    content = (
        f'<div lang="{lang}"><h1>{title}</h1>'
        f"<p>Class 10 | {SUBJECTS[note['subject']]}</p>"
        + "".join(
            f"<h2>{html.escape(section['heading'])}</h2>{section['html']}" for section in note["sections"]
        )
        + f'<p>Adapted from <a href="{html.escape(note["sourceUrl"], quote=True)}">Nextoper</a></p></div>'
    )
    css = """
      body {font-size: 11pt; font-family: sans-serif;}
      h1 {font-size: 21pt;} h2 {font-size: 15pt;} h3 {font-size: 12pt;}
      th,td {border: 1px solid #aaa; padding: 4px;} a {color: #173969;}
    """
    from io import BytesIO

    output = BytesIO()
    story = fitz.Story(content, user_css=css)
    page = fitz.paper_rect("a4")
    frame = page + (42, 38, -42, -38)
    writer = fitz.DocumentWriter(output)
    more = True
    while more:
        device = writer.begin_page(page)
        more, filled = story.place(frame)
        if fitz.Rect(filled).is_empty:
            raise ValueError(f"PDF could not lay out {note['slug']}")
        story.draw(device)
        writer.end_page()
    writer.close()
    with fitz.open(stream=output.getvalue(), filetype="pdf") as document:
        document.set_metadata({"title": note["title"], "author": "Nextoper Editorial Team"})
        document.xref_set_key(-1, "ID", "null")
        return document.tobytes(garbage=3, deflate=True, no_new_id=True), len(document)


async def publish(manifest: list[dict], apply: bool) -> None:
    sys.path.insert(0, str(BACKEND))
    from sqlalchemy import select, text
    from sqlalchemy.engine import make_url
    from sqlalchemy.ext.asyncio import AsyncSession

    from app.core.config import get_settings
    from app.db.models import File, Note, PaperStatus
    from app.db.session import make_engine
    from app.services.storage import bucket_head, bucket_put

    settings = get_settings()
    url = make_url(settings.supabase_db_pooler_url).set(port=5432)
    engine = make_engine(url)
    slugs = [note["slug"] for note in manifest]
    imported = []
    uploaded_at = datetime.now(UTC)
    bucket_limit = asyncio.Semaphore(6)

    async def store_object(object_key: str, data: bytes, mime: str) -> None:
        async with bucket_limit:
            size = await bucket_head("new", object_key)
            if size is None:
                await bucket_put("new", object_key, data, mime)
                size = await bucket_head("new", object_key)
            if size != len(data):
                raise ValueError(f"Unexpected object length for {object_key}")

    async with AsyncSession(engine) as session, session.begin():
        await session.execute(text("select pg_advisory_xact_lock(470026101)"))
        existing = (
            await session.execute(
                select(Note, File).outerjoin(File, Note.file_id == File.id).where(Note.slug.in_(slugs))
            )
        ).all()
        matches = {}
        for note_row, file_row in existing:
            if not file_row or not file_row.r2_key.startswith(f"{KEY_ROOT}{note_row.slug}/"):
                raise ValueError(f"Refusing to replace an unrelated note: {note_row.slug}")
            if note_row.status not in (PaperStatus.pending_review, PaperStatus.published):
                raise ValueError(f"Preserving moderated status for {note_row.slug}: {note_row.status}")
            matches[note_row.slug] = (note_row, file_row)

        for note in manifest:
            slug = note["slug"]
            if not re.fullmatch(r"cbse-class-10-[a-z0-9-]+", slug):
                raise ValueError(f"Unexpected slug: {slug}")
            raw = (json.dumps(note, ensure_ascii=False, sort_keys=True) + "\n").encode()
            pdf, pages = make_pdf(note)
            sha = hashlib.sha256(pdf).hexdigest()
            fingerprint = hashlib.sha256(raw + sha.encode()).hexdigest()[:20]
            base_key = f"{KEY_ROOT}{slug}/{fingerprint}"
            key = f"{base_key}.pdf"
            imported.append((note, raw, pdf, pages, sha, base_key, key))

        if not apply:
            print(
                f"Dry run: {len(imported)} PDFs generated, {len(matches)} existing migration records; no writes"
            )
        else:
            batch_size = 12
            for start in range(0, len(imported), batch_size):
                batch = imported[start : start + batch_size]
                async with asyncio.TaskGroup() as tasks:
                    for _, raw, pdf, _, _, base_key, key in batch:
                        tasks.create_task(store_object(f"{base_key}.json", raw, "application/json"))
                        tasks.create_task(store_object(key, pdf, "application/pdf"))
                print(f"Verified objects for {start + len(batch)} of {len(imported)} chapters", flush=True)

            shas = [item[4] for item in imported]
            current_files = {
                file.sha256: file
                for file in (await session.scalars(select(File).where(File.sha256.in_(shas)))).all()
            }
            for index, (note, _, pdf, pages, sha, _, key) in enumerate(imported):
                slug = note["slug"]
                current = current_files.get(sha)
                if current is not None and current.r2_key != key:
                    raise ValueError(f"File hash already belongs to a different object: {slug}")
                if current is None:
                    current = File(
                        sha256=sha,
                        r2_key=key,
                        size_bytes=len(pdf),
                        pages=pages,
                        mime="application/pdf",
                        needs_covers=False,
                        in_new_bucket=True,
                    )
                    session.add(current)
                    await session.flush()
                current.in_new_bucket = True
                title = f"CBSE Class 10 {SUBJECTS[note['subject']]}: {note['title']}"
                existing_note = matches.get(slug, (None, None))[0]
                if existing_note is None:
                    existing_note = Note(
                        slug=slug,
                        status=PaperStatus.published,
                        created_at=uploaded_at - timedelta(microseconds=index),
                    )
                    session.add(existing_note)
                existing_note.title = title
                existing_note.description = note["description"]
                existing_note.file_id = current.id
                print(f"Verified storage and linked {slug}", flush=True)
    await engine.dispose()
    if apply:
        print(f"Committed {len(imported)} notes")
    for note, _, pdf, pages, _, _, _ in imported[:1]:
        print(f"Sample PDF: {note['slug']}, {pages} pages, {len(pdf)} bytes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--prepare-from", type=Path, help="Directory of saved Nextoper source HTML and its chapter index"
    )
    parser.add_argument("--publish", action="store_true", help="Write verified PDFs, text and notes")
    parser.add_argument("--slug", help="Dry run or publish one chapter")
    args = parser.parse_args()
    if args.prepare_from:
        prepare(args.prepare_from)
    else:
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
        if args.slug:
            manifest = [note for note in manifest if args.slug == note["slug"]]
        if not manifest:
            parser.error("No matching notes")
        asyncio.run(publish(manifest, args.publish))
