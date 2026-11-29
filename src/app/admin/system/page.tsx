import { AdminAction } from "@/components/admin/admin-action";
import { NoPermission } from "@/components/admin/no-permission";
import { PageHeader, StatCard } from "@/components/admin/ui";
import { Badge } from "@/components/ui/badge";
import { authedFetch, getMe } from "@/lib/api/server";

interface Check {
  group: string;
  label: string;
  status: "ok" | "warn" | "fail" | "info";
  detail: string;
  fix: string;
}
interface System {
  environment: string;
  production: boolean;
  production_errors: string[];
  production_warnings: string[];
  checks: Check[];
  summary: { fail: number; warn: number; ok: number };
  papers: { published: number; branded: number };
}

const TONE: Record<Check["status"], string> = {
  ok: "bg-success/15 text-success",
  warn: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  fail: "bg-destructive/15 text-destructive",
  info: "bg-muted text-muted-foreground",
};
const LABEL: Record<Check["status"], string> = {
  ok: "OK",
  warn: "Check",
  fail: "Fix",
  info: "Info",
};

const TESTS = [
  {
    id: "storage",
    label: "Test storage",
    ok: "Storage works: wrote, read and deleted a test file",
  },
  { id: "telegram", label: "Test Telegram", ok: "Test message sent to the backup channel" },
  {
    id: "revalidate",
    label: "Test website refresh",
    ok: "The website accepted the refresh request",
  },
];

interface Traffic {
  day_utc: string;
  requests: number;
  bytes: number;
  routes: { route: string; requests: number; bytes: number }[];
  callers: { caller: string; requests: number; bytes: number; agent: string }[];
}

const mb = (n: number) => `${(n / 1048576).toFixed(n < 10485760 ? 2 : 1)} MB`;

export default async function SystemPage() {
  if ((await getMe())?.role !== "admin") return <NoPermission />;
  const sys = await authedFetch<System>("/admin/system", {}, "/admin/system");
  const traffic = await authedFetch<Traffic>("/admin/traffic", {}, "/admin/system").catch(() => null);

  // Filter out unused legacy checks (e.g. Google Drive backup, which was replaced by B2 & Telegram)
  const checks = sys.checks.filter(
    (c) => !c.label.toLowerCase().includes("google drive"),
  );
  const groups = [...new Set(checks.map((c) => c.group))];

  return (
    <>
      <PageHeader
        title="System status"
        description="Server configuration, storage connections, and security health diagnostics. Secret keys are managed in environment variables."
        actions={
          <div className="flex flex-wrap gap-2">
            {TESTS.map((t) => (
              <AdminAction
                key={t.id}
                label={t.label}
                path={`/admin/system/test/${t.id}`}
                success={t.ok}
              />
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 min-w-0 max-w-full w-full">
        <StatCard
          label="Environment"
          value={sys.environment}
          hint={sys.production ? "Production mode enabled" : "Development mode"}
        />
        <StatCard
          label="Needs fixing"
          value={sys.summary.fail}
          tone={sys.summary.fail ? "bad" : undefined}
        />
        <StatCard
          label="Worth checking"
          value={sys.summary.warn}
          tone={sys.summary.warn ? "warn" : undefined}
        />
        <StatCard
          label="PDFs branded"
          value={`${sys.papers.branded.toLocaleString("en-IN")} / ${sys.papers.published.toLocaleString("en-IN")}`}
          hint="Stored in B2 storage vault"
        />
      </div>

      {traffic && (
        <section className="mt-8 border-2 border-border bg-card shadow-hard-sm min-w-0 max-w-full overflow-hidden">
          <h2 className="border-b-2 border-border px-4 py-3 text-lg font-bold uppercase tracking-wide">API traffic today</h2>
          <p className="px-4 pt-3 text-xs text-muted-foreground">
            What the API has sent out since 00:00 UTC ({traffic.day_utc}), counted in memory and restarted when the server
            restarts: {traffic.requests.toLocaleString("en-IN")} requests, {mb(traffic.bytes)}. Render counts these bytes
            against its monthly allowance. A caller that is not the website or Cloudflare and sends a lot is probably a bot.
          </p>
          <div className="grid gap-6 p-4 lg:grid-cols-2">
            <div className="min-w-0">
              <h3 className="mb-2 text-sm font-semibold">Biggest endpoints</h3>
              <ul className="space-y-1 text-xs">
                {traffic.routes.map((r) => (
                  <li key={r.route} className="flex justify-between gap-3">
                    <span className="truncate font-mono">{r.route}</span>
                    <span className="shrink-0 tabular-nums">{r.requests.toLocaleString("en-IN")} calls · {mb(r.bytes)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <h3 className="mb-2 text-sm font-semibold">Biggest callers</h3>
              <ul className="space-y-1 text-xs">
                {traffic.callers.map((c) => (
                  <li key={c.caller} className="flex justify-between gap-3" title={c.agent}>
                    <span className="truncate font-mono">{c.caller} <span className="text-muted-foreground">{c.agent}</span></span>
                    <span className="shrink-0 tabular-nums">{c.requests.toLocaleString("en-IN")} calls · {mb(c.bytes)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {sys.production && sys.production_errors.length > 0 && (
        <p
          role="alert"
          className="mt-6 border-2 border-destructive bg-card p-4 text-sm text-destructive"
        >
          Production problems: {sys.production_errors.join("; ")}
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 min-w-0 max-w-full w-full">
        {groups.map((g) => (
          <section
            key={g}
            aria-labelledby={`g-${g}`}
            className="border-2 border-border bg-card shadow-hard-sm min-w-0 max-w-full overflow-hidden"
          >
            <h2 id={`g-${g}`} className="border-b-2 border-border px-4 py-3 text-lg sm:text-xl font-bold uppercase tracking-wide">
              {g}
            </h2>
            <ul className="divide-y text-sm">
              {checks
                .filter((c) => c.group === g)
                .map((c) => (
                  <li key={c.label} className="flex items-start gap-3 px-4 py-3 min-w-0">
                    <Badge className={`mt-0.5 w-14 shrink-0 justify-center font-bold uppercase text-[10px] tracking-wider ${TONE[c.status]}`}>
                      {LABEL[c.status]}
                    </Badge>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-foreground">{c.label}</span>
                      <span className="block break-words text-xs text-muted-foreground mt-0.5">{c.detail}</span>
                      {c.fix && c.status !== "ok" && (
                        <span className="mt-1 block break-words text-xs font-semibold text-destructive">
                          Fix: {c.fix}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
