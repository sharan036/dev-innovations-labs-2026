import { Brand } from './brand';
import { navigation, navigationHref, contact, type NavigationContext } from '@/content/site';

export function Footer({ context = 'home' }: Readonly<{ context?: NavigationContext }>) {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand"><Brand footer/><p>Building digital products with purpose, creativity and engineering discipline.</p></div>
        <div><h3>Explore</h3><ul>{navigation.map(link => <li key={link.href}><a href={navigationHref(link.href, context)}>{link.label}</a></li>)}</ul></div>
        <div><h3>Connect</h3><ul><li><a href={`mailto:${contact.email}`}>{contact.email}</a></li><li><a href={contact.whatsapp}>WhatsApp</a></li><li><a href="#contact">Start a project</a></li></ul><div className="socials"><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a><a href={contact.instagram}>Instagram</a></div></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Dev Innovations Labs. All rights reserved.</span><a href="#home">Back to top</a></div>
    </footer>
  );
}
