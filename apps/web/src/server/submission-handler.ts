import { positions } from '@/content/hiring';
import { createSubmissionHandler } from './submissions';

export const submissionsEnabled = () => process.env.DIL_SUBMISSIONS_ENABLED === 'true';
export const resumesEnabled = () => submissionsEnabled() && process.env.DIL_RESUME_UPLOADS_ENABLED === 'true';
const submit = createSubmissionHandler(positions, submissionsEnabled, fetch, Date.now, resumesEnabled);

// Count acknowledged requests and upstream failures without inspecting customer data.
export async function handleSubmission(request: Request, kind: 'contact' | 'hiring') {
  const start = Date.now();
  const response = await submit(request, kind);
  if (response.status === 200 || response.status === 502) {
    console.info(JSON.stringify({
      severity: response.status === 200 ? 'INFO' : 'WARNING',
      event: 'submission_outcome',
      kind,
      outcome: response.status === 200 ? 'acknowledged' : 'unconfirmed',
      durationMs: Math.max(0, Date.now() - start),
    }));
  }
  return response;
}
