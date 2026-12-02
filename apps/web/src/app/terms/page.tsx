import Link from 'next/link';
import { LegalDocument, legalMetadata } from '@/components/legal/legal-document';
import { TermsContent } from '@/components/legal/legacy-policies';

export const metadata = legalMetadata('BeerMug Filling — Terms & Conditions', 'The existing terms and conditions for the BeerMug Filling mobile application.', '/terms');

export default function Page() {
  return <LegalDocument title="Terms & Conditions" eyebrow="BEERMUG FILLING / APP TERMS" scope={<p>These are the existing BeerMug Filling mobile application terms. They are not a services agreement or terms for other Dev Innovations Labs products. See the <Link href="/privacy-policy">app privacy policy</Link> for the associated policy.</p>}>
    <TermsContent/>
  </LegalDocument>;
}
