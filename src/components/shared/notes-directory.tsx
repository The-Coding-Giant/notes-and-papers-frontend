import { Breadcrumbs, type Crumb } from "@/components/shared/breadcrumbs";

export function NotesDirectory({
  title,
  path,
  parents,
  intro,
  children,
}: {
  title: string;
  path: string;
  parents: readonly Crumb[];
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-6 sm:space-y-8">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, ...parents, { name: title, path }]} />
      <header className="space-y-2">
        <h1 className="max-w-6xl break-words font-display text-3xl uppercase leading-tight tracking-tight sm:text-5xl">
          {title}
        </h1>
        {intro && <p className="max-w-3xl text-muted-foreground">{intro}</p>}
      </header>
      {children}
    </div>
  );
}
