import type { Metadata } from 'next';
import { AdminPortal } from '@/components/operations/admin-portal';
import { validDriveClientId } from '@/lib/certificate-drive';
export const dynamic='force-dynamic';
export const metadata: Metadata={title:'Administration | Dev Innovations Labs',robots:{index:false,follow:false}};
export default function AdminPage() {
  const config={
    apiKey:process.env.FIREBASE_WEB_API_KEY??'',
    authDomain:process.env.FIREBASE_WEB_AUTH_DOMAIN??'',
    appId:process.env.FIREBASE_WEB_APP_ID??'',
    projectId:'beermuggame-e46d3',
  };
  const enabled=process.env.DIL_SECURE_OPERATIONS_ENABLED==='true'&& !!config.apiKey&&!!config.authDomain&&!!config.appId;
  const drive=process.env.GOOGLE_DRIVE_WEB_CLIENT_ID??'';
  const driveClientId=enabled&&process.env.DIL_CERTIFICATE_DRIVE_ENABLED==='true'&&validDriveClientId(drive)?drive:'';
  return <AdminPortal enabled={enabled} config={config} driveClientId={driveClientId} archiveEnabled={enabled&&process.env.DIL_CERTIFICATE_STORAGE_ENABLED==='true'} publicImageEnabled={enabled&&process.env.DIL_CERTIFICATE_STORAGE_ENABLED==='true'&&process.env.DIL_CERTIFICATE_PUBLIC_IMAGE_ENABLED==='true'}/>;
}
