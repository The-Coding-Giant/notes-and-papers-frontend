import { getHubIntro } from "@/content/intros";

/** A written introduction under the paper lists of an exam, course, semester or subject page (static text, no data call). */
export function HubIntro({ path, title }: { path: string; title?: string }) {
  const content = getHubIntro(path);
  if (!content) return null;
  return (
    <section aria-labelledby="hub-intro-heading" className="max-w-4xl space-y-5 border-t-2 border-border pt-10">
      <h2 id="hub-intro-heading" className="text-2xl sm:text-3xl">
        {title ?? "About these papers"}
      </h2>
      <div className="space-y-4 text-muted-foreground">
        {content.intro.split(/\n\s*\n/).map((para) => (
          <p key={para.slice(0, 40)}>{para}</p>
        ))}
      </div>
      {content.points.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">How to use them</h3>
          <ul className="space-y-1.5">
            {content.points.map((p) => (
              <li key={p} className="ml-5 list-disc text-muted-foreground">
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}
      {content.faqs.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Questions students ask</h3>
          <dl className="space-y-3">
            {content.faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold">{f.q}</dt>
                <dd className="text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
