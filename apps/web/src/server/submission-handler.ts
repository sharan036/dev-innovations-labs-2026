import { positions } from '@/content/hiring';
import { createSubmissionHandler } from './submissions';

export const submissionsEnabled = () => process.env.DIL_SUBMISSIONS_ENABLED === 'true';
export const handleSubmission = createSubmissionHandler(positions, submissionsEnabled);
