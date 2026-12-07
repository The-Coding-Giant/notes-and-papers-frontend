import { Breadcrumbs, type Crumb } from "@/components/shared/breadcrumbs";

export function NotesDirectory({
  title,
  path,
  parents,
  children,
}: {
  title: string;
  path: string;
  parents: readonly Crumb[];
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-6 sm:space-y-8">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, ...parents, { name: title, path }]} />
      <h1 className="max-w-6xl break-words text-3xl leading-tight sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      {children}
    </div>
  );
}
