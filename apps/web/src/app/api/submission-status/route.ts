import { submissionsEnabled, resumesEnabled } from '@/server/submission-handler';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// This exposes the runtime's forwarding gate, not backend or spreadsheet health.
export function GET() {
  return Response.json({ enabled: submissionsEnabled(), ...(resumesEnabled() ? { resumeUploads: true } : {}) }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
