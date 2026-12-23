/**
 * ads.txt: the companies allowed to sell ads on this site.
 * Our AdSense line is always first. Ezoic keeps its own list (srv.adstxtmanager.com); its lines are added when it has some.
 */
export const revalidate = 3600;

const ADSENSE = "google.com, pub-8393029873906688, DIRECT, f08c47fec0942fa0";
const EZOIC_LIST = "https://srv.adstxtmanager.com/19390/notesandpapers.in";

export async function GET() {
  const lines = [ADSENSE];
  try {
    const res = await fetch(EZOIC_LIST, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) });
    if (res.ok) {
      for (const raw of (await res.text()).split(/\r?\n/)) {
        const line = raw.trim();
        if (line && !line.startsWith("<") && !lines.some((l) => l.toLowerCase() === line.toLowerCase())) lines.push(line);
      }
    }
  } catch {
    // Ezoic's list is unreachable: serve just the AdSense line.
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
