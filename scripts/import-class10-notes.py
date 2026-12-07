"""Prepare full Nextoper chapter notes and publish their PDFs to the existing Notes catalog."""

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
CONTENT = FRONTEND / "src" / "content" / "school-notes"
SUBJECTS = {
    "accountancy": "Accountancy",
    "business-studies": "Business Studies",
    "economics": "Economics",
    "geography": "Geography",
    "history": "History",
    "mathematics": "Mathematics",
    "political-science": "Political Science",
    "science": "Science",
    "social-science": "Social Science",
    "english": "English",
    "hindi": "Hindi",
}
ALLOWED = {
    "p",
    "br",
    "hr",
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
    "caption",
    "blockquote",
    "details",
    "summary",
    "pre",
    "code",
    "dl",
    "dt",
    "dd",
    "figcaption",
}
DISCARD = {"script", "style", "iframe", "form", "svg", "button", "nav", "noscript"}
BLOCKS = {
    "p",
    "table",
    "ul",
    "ol",
    "blockquote",
    "details",
    "pre",
    "dl",
    "figcaption",
}
TOP_LEVEL = {"h1", "h2", "h3", "h4", "h5", "h6", *BLOCKS}
CONTENTS = re.compile(r"^(?:table of contents|contents|jump to a section|विषय[-\s]सूची)\b", re.I)
RELATED = re.compile(
    r"^(?:also read|more class 10 .* notes|more notes|related notes|related posts|"
    r"your are nextoper|leave a reply|stay connected|more mark low efforts)",
    re.I,
)
PROMOTION = re.compile(
    r"^(?:want notes for every chapter|save free notes pdf|click here to save|"
    r"get free class 10 .{0,90} pdf notes|download (?:the |your )?free pdf|"
    r"no sign[- ]?up needed|share this|check out\s*:?\s*$|"
    r"अधिक नोट्स\s*[:：]|यहाँ क्लिक करके पीडीएफ डाउनलोड करें)",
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
    if node.name in {"br", "hr"}:
        return f"<{node.name}>"
    content = "".join(safe_markup(child) for child in node.children)
    if node.name in ALLOWED:
        span = ""
        if node.name in {"th", "td"}:
            for attr in ("rowspan", "colspan"):
                value = node.get(attr, "")
                if re.fullmatch(r"[1-9][0-9]?", value):
                    span += f' {attr}="{value}"'
        return f"<{node.name}{span}>{content}</{node.name}>"
    return content


def content_nodes(body) -> Iterator:
    from bs4 import Tag

    for node in body.children:
        if not isinstance(node, Tag) or node.name in DISCARD:
            continue
        if node.name in TOP_LEVEL:
            yield node
        elif node.find(TOP_LEVEL):
            yield from content_nodes(node)
        elif node.name in {"div", "section", "figure", "span"} and node.get_text(strip=True):
            yield node


def source_sections(soup, source_slug: str, language: str) -> list[dict[str, str]]:
    body = soup.select_one(".entry-content, article.single-page-article")
    if body is None:
        raise ValueError(f"Missing article body: {source_slug}")

    hlevel = 3 if len(body.find_all("h2")) <= 1 else 2
    if source_slug == "class-10-english-how-to-tell-wild-animals-notes":
        # Invalid div nesting splits this post across the surrounding layout.
        start = body.find("h1")
        if start is None:
            raise ValueError("Missing article heading in the malformed source")
        nodes = (
            node
            for node in start.find_all_next(TOP_LEVEL)
            if not node.find_parent(["footer", *BLOCKS, *DISCARD])
        )
        hlevel = 2
    else:
        nodes = content_nodes(body)

    heading = "परिचय" if language == "hi-IN" else "Introduction"
    blocks = []
    sections = []
    skipped_section = False
    for node in nodes:
        visible = node.get_text(" ", strip=True)
        if not visible:
            continue
        if node.name in TOP_LEVEL - BLOCKS:
            if node.name == "h1":
                continue
            if RELATED.match(visible) and sections:
                break
            if int(node.name[1]) <= hlevel:
                if blocks:
                    sections.append((heading, "".join(blocks)))
                heading, blocks = visible, []
                skipped_section = bool(CONTENTS.match(visible) or PROMOTION.match(visible))
            elif not skipped_section and not PROMOTION.match(visible):
                level = min(4, int(node.name[1]) - hlevel + 2)
                blocks.append(f"<h{level}>{safe_markup(node)}</h{level}>")
            continue
        if skipped_section or CONTENTS.match(visible) or PROMOTION.match(visible):
            continue
        markup = safe_markup(node)
        if node.name not in BLOCKS:
            markup = f"<p>{markup}</p>"
        if words(markup):
            blocks.append(markup)
    if blocks:
        sections.append((heading, "".join(blocks)))

    return [
        {"id": f"section-{index}", "heading": title, "html": body_markup}
        for index, (title, body_markup) in enumerate(sections, 1)
        if words(body_markup) >= 3
    ]


def manifest_path(grade: int) -> Path:
    return CONTENT / f"class-{grade}.json"


def storage_prefix(grade: int) -> str:
    return "notes/cbse/class-10/" if grade == 10 else f"notes/school/class-{grade}/"


def prepare(source_dir: Path, grade: int) -> None:
    from bs4 import BeautifulSoup

    entries = json.loads((source_dir / "index.json").read_text(encoding="utf-8"))
    notes = []
    counts = []
    subjects = Counter()
    for entry in entries:
        if entry.get("grade", 10) != grade:
            continue
        source_slug = urlsplit(entry["url"]).path.strip("/")
        if grade == 10 and source_slug.startswith("class-9-"):
            print(f"Skipped out-of-scope source: {entry['url']}")
            continue
        soup = BeautifulSoup((source_dir / f"{source_slug}.html").read_text(encoding="utf-8"), "html.parser")
        subject = entry["subject"]
        subject_name = SUBJECTS[subject]
        title = re.sub(r"^\d+\s*[:.]\s*", "", entry["label"]).strip()
        title = re.sub(r"\s{2,}", " ", title)
        if subject == "hindi":
            title = re.sub(r"\s+\([A-Za-z].*\)$", "", title)
        group = entry["group"]
        book = group.split(" - ", 1)[-1].replace(" Notes & Summary", "")
        if subject == "english" and "First Flight Prose" in book:
            book = "First Flight Prose"
        if not book.startswith(("First Flight", "Footprints")) and group == book:
            book = ""
        prefix = "cbse-class-10-" if grade == 10 else f"class-{grade}-"
        slug = prefix + re.sub(rf"^(?:cbse-)?(?:class-{grade}|{grade}th-class)-", "", source_slug)
        slug = re.sub(r"-(?:pdf-notes|notes|note)$", "", slug)
        if subject == "english":
            slug = prefix + "english-" + re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
        published = soup.select_one('meta[property="article:published_time"]')
        published_date = published.get("content", "")[:10] if published else ""
        article = soup.select_one(".entry-content, article.single-page-article")
        article_text = article.get_text(" ", strip=True) if article else ""
        hindi = (
            subject == "hindi"
            or bool(re.search(r"[\u0900-\u097f]", title))
            or len(re.findall(r"[\u0900-\u097f]", article_text)) > len(article_text) / 4
        )
        language = "hi-IN" if hindi else "en-IN"
        description = (
            f"कक्षा {grade} के लिए {title} के अध्ययन नोट्स और डाउनलोड करने योग्य पीडीएफ।"
            if hindi
            else f"Read the Class {grade} {subject_name} notes for {title}, with chapter explanations and a downloadable PDF."
        )
        sections = source_sections(soup, source_slug, language)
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
                "grade": grade,
                "subject": subject,
                "book": book,
                "title": title,
                "description": description,
                "language": language,
                "sourceUrl": entry["url"],
                "datePublished": published_date or date.today().isoformat(),
                "dateModified": date.today().isoformat(),
                "sections": sections,
            }
        )
    if not notes or len({note["slug"] for note in notes}) != len(notes):
        raise ValueError("Chapter slugs collide")
    manifest_path(grade).write_text(json.dumps(notes, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Prepared {len(notes)} notes: {dict(subjects)}")
    print(f"Word range: {min(counts)} to {max(counts)}")


def make_pdf(note: dict) -> tuple[bytes, int]:
    import pymupdf as fitz

    title = html.escape(note["title"])
    lang = note["language"]
    content = (
        f'<div lang="{lang}"><h1>{title}</h1>'
        f"<p>Class {note.get('grade', 10)} | {SUBJECTS[note['subject']]}</p>"
        + "".join(
            f"<h2>{html.escape(section['heading'])}</h2>{section['html']}" for section in note["sections"]
        )
        + "</div>"
    )
    css = """
      body {font-size: 11pt; font-family: sans-serif;}
      h1 {font-size: 21pt;} h2 {font-size: 15pt;} h3 {font-size: 12pt;}
      table {font-size: 10pt;} th,td {border: 1px solid #aaa; padding: 4px;}
      pre {white-space: pre-wrap;}
    """
    from io import BytesIO

    output = BytesIO()
    story = fitz.Story(content, user_css=css)
    page = fitz.paper_rect("a4")
    frame = page + (42, 38, -42, -38)
    writer = fitz.DocumentWriter(output)
    more = True
    for _ in range(30):
        device = writer.begin_page(page)
        more, filled = story.place(frame)
        if fitz.Rect(filled).is_empty:
            raise ValueError(f"PDF could not lay out {note['slug']}")
        story.draw(device)
        writer.end_page()
        if not more:
            break
    else:
        writer.close()
        raise ValueError(f"PDF exceeded the page limit: {note['slug']}")
    writer.close()
    with fitz.open(stream=output.getvalue(), filetype="pdf") as document:
        document.set_metadata({"title": note["title"], "author": "Nextoper Editorial Team"})
        document.xref_set_key(-1, "ID", "null")
        return document.tobytes(garbage=3, deflate=True, no_new_id=True), len(document)


async def publish(manifest: list[dict], grade: int, apply: bool) -> None:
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
    key_root = storage_prefix(grade)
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
            if not file_row or not file_row.r2_key.startswith(f"{key_root}{note_row.slug}/"):
                raise ValueError(f"Refusing to replace an unrelated note: {note_row.slug}")
            if note_row.status not in (PaperStatus.pending_review, PaperStatus.published):
                raise ValueError(f"Preserving moderated status for {note_row.slug}: {note_row.status}")
            matches[note_row.slug] = (note_row, file_row)

        for note in manifest:
            slug = note["slug"]
            if (
                not re.fullmatch(rf"(?:cbse-)?class-{grade}-[a-z0-9-]+", slug)
                or note.get("grade", 10) != grade
            ):
                raise ValueError(f"Unexpected slug: {slug}")
            raw = (json.dumps(note, ensure_ascii=False, sort_keys=True) + "\n").encode()
            pdf, pages = make_pdf(note)
            sha = hashlib.sha256(pdf).hexdigest()
            fingerprint = hashlib.sha256(raw + sha.encode()).hexdigest()[:20]
            base_key = f"{key_root}{slug}/{fingerprint}"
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
            linked_files = {}
            for note, _, pdf, pages, sha, _, key in imported:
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
                    current_files[sha] = current
                current.in_new_bucket = True
                linked_files[slug] = current
            await session.flush()

            for index, note in enumerate(manifest):
                slug = note["slug"]
                title = f"Class {grade} {SUBJECTS[note['subject']]}: {note['title']}"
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
                existing_note.file_id = linked_files[slug].id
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
    parser.add_argument("--grade", choices=(9, 10, 11, 12), default=10, type=int)
    parser.add_argument("--slug", help="Dry run or publish one chapter")
    args = parser.parse_args()
    if args.prepare_from:
        prepare(args.prepare_from, args.grade)
    else:
        manifest = json.loads(manifest_path(args.grade).read_text(encoding="utf-8"))
        if args.slug:
            manifest = [note for note in manifest if args.slug == note["slug"]]
        if not manifest:
            parser.error("No matching notes")
        asyncio.run(publish(manifest, args.grade, args.publish))
