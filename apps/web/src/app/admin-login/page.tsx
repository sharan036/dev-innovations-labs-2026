import type { Metadata } from 'next';
import { AdminPortal } from '@/components/operations/admin-portal';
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
  return <AdminPortal enabled={enabled} config={config}/>;
}
