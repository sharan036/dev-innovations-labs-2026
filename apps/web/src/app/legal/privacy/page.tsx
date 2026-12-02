import Link from 'next/link';
import { LegalDocument, legalMetadata } from '@/components/legal/legal-document';
import { contact } from '@/content/site';

export const metadata = legalMetadata('Website data-use notice', 'An explanation of the information entered in Dev Innovations Labs website inquiry and hiring forms and the current preview submission behavior.', '/legal/privacy', true);

export default function Page() {
  return <LegalDocument title="Website data-use notice" eyebrow="DEV INNOVATIONS LABS / WEBSITE" scope={<p>This notice describes the current website preview and its planned submission flow. The online forwarding service is disabled by default, and the final privacy and retention arrangements require review before live submissions are enabled.</p>}>
    <h2>Information you choose to provide</h2>
    <p>The contact form asks for your name, email address, subject or service of interest, and project details so the team can respond to your inquiry.</p>
    <p>The hiring form asks for your name, email address, phone number, LinkedIn profile, role of interest and cover letter. Résumé uploads are not accepted; use the LinkedIn profile and cover letter instead. These details are intended for recruitment follow-up. Please share only information relevant to your inquiry or application; do not include passwords, identity document numbers or unrelated sensitive information.</p>
    <h2>How the forms work</h2>
    <p>When online submissions are enabled, the website validates the information and forwards it to the existing Dev Innovations Labs contact or hiring backend. The website does not write directly to a spreadsheet. The existing backend stores validated submissions in its configured Google Sheets tabs and may send an acknowledgment to your submitted email address and a notification to the team. Live forwarding remains disabled by default in the preview. The forms remain disabled until the website confirms that forwarding is enabled. A submission is not marked received unless the backend acknowledges it. The backend confirms the spreadsheet write before returning success; the website does not independently read the spreadsheet.</p>
    <p>The team must approve access arrangements, retention periods, consent recording and hosting/backend log retention before public submissions are enabled. No résumé files are accepted or stored by the website. The website checks your consent choice before forwarding but does not itself store a consent record.</p>
    <h2>Private certificate administration</h2>
    <p>Approved administrators sign in with Firebase Authentication and an authenticator code. The secured certificate registry contains recipient names, courses, certificate identifiers and issue dates; the public verifier shows only validity, identifier, course and issue date. Certificate templates and generated artwork are processed locally in the administrator’s browser. If the optional Google Drive export is configured and the administrator grants Google permission, the composed PNG is saved to the selected Drive account. The site does not grant public sharing or retain the Drive access token. Before using real recipient artwork, the team must approve the destination account, access controls and retention arrangements.</p>
    <p>If the optional certificate archive is enabled, an authenticated administrator can explicitly send the composed PNG through the secured backend to the designated Cloud Storage certificate folder. Original templates and PDF exports are not uploaded. The archive uses create-only filenames and does not publish files or create public links. Existing bucket permissions, access controls and retention must be approved before real recipient artwork is archived.</p>
    <h2>Browser preferences</h2>
    <p>The website saves your selected light or dark theme preference in your browser’s local storage when available. This allows the same appearance to be used on your next visit. You can change it with the theme toggle or remove the saved value through your browser’s site-data settings.</p>
    <h2>External links and direct contact</h2>
    <p>Links to projects, products, social platforms, email and WhatsApp take you to other services. Information you choose to share through those services is also subject to their own policies and settings.</p>
    <h2>Questions or changes to information</h2>
    <p>For privacy questions, complaints, requests to access, correct or delete information, or to withdraw your consent, contact <a href={`mailto:${contact.email}`}>{contact.email}</a>. You can also use the <Link href="/#contact">direct contact options</Link>.</p>
    <p>The separate BeerMug Filling <Link href="/privacy-policy">privacy policy</Link> and <Link href="/terms">terms</Link> apply to that mobile application, not this website.</p>
  </LegalDocument>;
}
