"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Trash2 } from "lucide-react";

const results = ["Solved", "Check again", "Revise"] as const;
type Entry = { topic: string; result: (typeof results)[number] };

function isEntry(value: unknown): value is Entry {
  if (!value || typeof value !== "object") return false;
  const entry = value as Entry;
  return typeof entry.topic === "string" && entry.topic.length <= 80 && results.includes(entry.result);
}

export function PaperReviewLog({ slug }: { slug: string }) {
  const storageKey = `np:review:${slug}`;
  const [entries, setEntries] = useState<Entry[]>([]);
  const [local, setLocal] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [topic, setTopic] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    function read() {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
        setEntries(Array.isArray(saved) ? saved.filter(isEntry).slice(0, 200) : []);
        setLocal(true);
      } catch {
        setLocal(false);
      }
      setLoaded(true);
    }
    read();
  }, [storageKey]);

  function update(next: Entry[]) {
    setEntries(next);
    try {
      if (next.length) localStorage.setItem(storageKey, JSON.stringify(next));
      else localStorage.removeItem(storageKey);
      setLocal(true);
    } catch {
      setLocal(false);
    }
  }

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = topic.trim();
    if (!name || entries.length >= 200) return;
    const result = new FormData(event.currentTarget).get("result");
    if (!isEntry({ topic: name, result })) return;
    update([...entries, { topic: name, result: result as Entry["result"] }]);
    setTopic("");
    setTouched(false);
  }

  const solved = entries.filter((entry) => entry.result === "Solved").length;
  const invalid = touched && !topic.trim();
  return (
    <details className="border-2 border-border bg-card px-4 shadow-hard-sm">
      <summary className="cursor-pointer py-4 font-bold">Track questions to revise{entries.length > 0 && ` (${entries.length - solved})`}</summary>
      <p className="pb-3 text-sm">
        After each attempt, record the question number and the idea you needed. Try the ones marked for revision again tomorrow without looking at your first answer.
      </p>
      {loaded && (
        <div className="space-y-4 pb-4 text-sm">
          <form onSubmit={add} className="space-y-3">
            <label className="block font-semibold" htmlFor="review-topic">
              Question or topic <span className="text-destructive" aria-hidden="true">*</span>
            </label>
            <input id="review-topic" maxLength={80} required value={topic}
              placeholder="e.g. Q4(b) — choose the correct formula"
              aria-invalid={invalid} aria-describedby={invalid ? "review-error" : undefined}
              onChange={(e) => setTopic(e.target.value)} onBlur={() => setTouched(true)}
              className="min-h-11 w-full border-2 border-input bg-background px-3 text-base" />
            {invalid && <p id="review-error" className="text-destructive">Enter a question number or topic.</p>}
            <div className="flex flex-wrap gap-2">
              <select name="result" aria-label="Attempt result" className="min-h-11 flex-1 border-2 border-input bg-background px-2 text-base">
                {results.map((result) => <option key={result}>{result}</option>)}
              </select>
              <button type="submit" disabled={!topic.trim() || entries.length >= 200}
                className="min-h-11 border-2 border-border bg-primary px-4 font-bold text-primary-foreground disabled:opacity-50">
                Add question
              </button>
            </div>
            {entries.length >= 200 && <p>Remove an entry before adding another question.</p>}
          </form>
          <p role="status" className="text-muted-foreground">
            {entries.length > 0 && `${solved} of ${entries.length} solved. `}
            {local ? "Saved only in this browser for this paper." : "Browser storage unavailable. This list will be lost when you leave."}
          </p>
          <ul className="divide-y divide-border/30">
            {entries.map((entry, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2 py-2">
                <span className="min-w-0 flex-1 basis-28 [overflow-wrap:anywhere]">{entry.topic}</span>
                <select className="min-h-11 border border-border bg-background px-1" value={entry.result}
                  aria-label={`Result for ${entry.topic}`}
                  onChange={(e) => update(entries.map((other, j) => i === j ? { ...entry, result: e.target.value as Entry["result"] } : other))}>
                  {results.map((result) => <option key={result}>{result}</option>)}
                </select>
                <button type="button" aria-label={`Remove ${entry.topic}`} className="grid size-11 place-items-center"
                  onClick={() => update(entries.filter((_, j) => i !== j))}>
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </details>
  );
}
