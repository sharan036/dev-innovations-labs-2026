import { createOperationsHandler } from '@/server/operations';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handler=createOperationsHandler({
  admin:()=>process.env.DIL_SECURE_OPERATIONS_ENABLED==='true',
  publicVerify:()=>process.env.DIL_CERTIFICATE_VERIFICATION_ENABLED==='true',
  archive:()=>process.env.DIL_CERTIFICATE_STORAGE_ENABLED==='true',
  publicImage:()=>process.env.DIL_CERTIFICATE_PUBLIC_IMAGE_ENABLED==='true',
});
export const GET=handler;
export const POST=handler;
