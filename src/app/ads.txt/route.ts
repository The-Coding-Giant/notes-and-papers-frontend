/** ads.txt: names the company allowed to sell ads on this site (Google AdSense). Publisher id from the AdSense account. */
export const revalidate = 86400;

export function GET() {
  return new Response("google.com, pub-8393029873906688, DIRECT, f08c47fec0942fa0\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
