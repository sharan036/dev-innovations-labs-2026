import { Mail, MessageCircle } from 'lucide-react';
import { contact } from '@/content/site';

export function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="shell contact-grid">
        <div><p className="eyebrow"><span className="small-line"/> LET’S BUILD SOMETHING</p><h2 id="contact-heading">Your next idea.<br/>Our next challenge.</h2><p>Tell us what you’re working on. Let’s explore how we can help you turn it into something real.</p></div>
        <div className="contact-actions">
          <a className="button button-dark" href={`mailto:${contact.email}?subject=Project%20inquiry`}><Mail size={19} aria-hidden="true"/> Send an inquiry</a>
          <a className="button button-contact-outline" href={contact.whatsapp}><MessageCircle size={19} aria-hidden="true"/> Chat on WhatsApp</a>
          <p>Choose email or WhatsApp to begin a conversation.</p>
        </div>
      </div>
    </section>
  );
}
