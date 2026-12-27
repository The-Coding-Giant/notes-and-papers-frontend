"use client";

import { useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

const fields = [
  ["duration", "Minutes available", 720],
  ["marks", "Total marks to attempt", 1000],
  ["review", "Minutes for checking", 720],
  ["question", "Marks for this question", 1000],
] as const;

type Field = (typeof fields)[number][0];

export function PaperTimePlanner() {
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const [values, setValues] = useState<Record<Field, string>>({ duration: "", marks: "", review: "0", question: "" });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const { duration, marks, review, question } = values;
  const errors: Partial<Record<Field, string>> = {};
  for (const [key, , max] of fields) {
    const min = key === "review" ? 0 : 1;
    if (!/^\d+$/.test(values[key]) || Number(values[key]) < min || Number(values[key]) > max)
      errors[key] = `Use a whole number from ${min} to ${max}.`;
  }
  if (!errors.review && !errors.duration && Number(review) >= Number(duration)) {
    errors.review = "Leave some time for writing.";
  }
  if (!errors.question && !errors.marks && Number(question) > Number(marks)) {
    errors.question = "Use a value within the total marks.";
  }
  const available = Number(duration) - Number(review);
  const seconds = Math.round((available * 60 * Number(question)) / Number(marks));
  return (
    <details className="group border-2 border-border bg-card px-4 shadow-hard-sm">
      <summary className="cursor-pointer py-4 font-bold">How much time can I spend on each answer?</summary>
      <div className="space-y-4 pb-5 text-sm">
        <p>
          Subtract your checking time, then divide the remaining minutes by the marks you must attempt.
          In a 90-minute practice run with 10 minutes to check and 40 marks to attempt, a 4-mark answer gets 8 minutes.
        </p>
        {interactive && <>
        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map(([key, label]) => {
            const error = touched[key] && errors[key];
            return (
              <div key={key}>
                <label className="block font-semibold" htmlFor={`plan-${key}`}>
                  {label} <span className="text-destructive" aria-hidden="true">*</span>
                </label>
                <input
                  id={`plan-${key}`} inputMode="numeric" required maxLength={4}
                  className="mt-1 min-h-11 w-full border-2 border-input bg-background px-3 text-base"
                  value={values[key]} aria-invalid={Boolean(error)}
                  aria-describedby={error ? `plan-error-${key}` : undefined}
                  onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                  onBlur={() => setTouched({ ...touched, [key]: true })}
                />
                {error && <p className="mt-1 text-destructive" id={`plan-error-${key}`}>{error}</p>}
              </div>
            );
          })}
        </div>
        <output className="block bg-muted p-3 text-base font-bold" aria-live="polite">
          {Object.keys(errors).length === 0
            ? `Aim for ${Math.floor(seconds / 60)} min ${seconds % 60} sec on this answer. You have ${available} minutes of writing time.`
            : "Enter the figures from your paper to calculate a time per answer."}
        </output>
        </>}
      </div>
    </details>
  );
}
