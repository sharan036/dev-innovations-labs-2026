import { handleSubmission } from '@/server/submission-handler';
export const runtime = 'nodejs';
export function POST(request: Request) {
  return handleSubmission(request, 'contact');
}
