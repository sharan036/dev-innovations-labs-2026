// Liveness only; no backend access, credentials, IDs or personal data.
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export function GET() {
  return Response.json({ status: 'ok' }, {
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
  });
}
