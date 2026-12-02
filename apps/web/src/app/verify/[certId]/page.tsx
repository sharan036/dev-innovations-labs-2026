import type { Metadata } from 'next';
import { PublicVerification } from '@/components/operations/public-verification';
export const metadata:Metadata={title:'Certificate verification | Dev Innovations Labs',robots:{index:false,follow:false}};
export default async function Page({params}:Readonly<{params:Promise<{certId:string}>}>){const {certId}=await params;return <PublicVerification key={certId} initialCode={certId}/>;}
