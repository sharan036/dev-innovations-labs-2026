import type { Metadata } from 'next';
import { PublicVerification } from '@/components/operations/public-verification';
export const metadata:Metadata={title:'Verify a certificate | Dev Innovations Labs',robots:{index:false,follow:false}};
export default function Page(){return <PublicVerification/>;}
