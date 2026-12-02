import { positions } from '@/content/hiring';
import { createSubmissionHandler } from './submissions';

export const handleSubmission = createSubmissionHandler(positions, () => process.env.DIL_SUBMISSIONS_ENABLED === 'true');
