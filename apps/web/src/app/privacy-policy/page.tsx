import Link from 'next/link';
import { LegalDocument, legalMetadata } from '@/components/legal/legal-document';
import { PrivacyPolicyContent } from '@/components/legal/legacy-policies';

export const metadata = legalMetadata('BeerMug Filling — Privacy Policy', 'The existing privacy policy for the BeerMug Filling mobile application.', '/privacy-policy');

export default function Page() {
  return <LegalDocument title="Privacy Policy" eyebrow="BEERMUG FILLING / APP POLICY" scope={<p>This is the existing BeerMug Filling mobile application policy, effective 6 February 2024. It does not describe this website’s inquiry or hiring forms. For website data, see the <Link href="/legal/privacy">website data-use notice</Link>.</p>}>
    <PrivacyPolicyContent/>
  </LegalDocument>;
}
