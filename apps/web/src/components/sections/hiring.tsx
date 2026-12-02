import { ArrowUpRight, Braces, BrainCircuit, Users } from 'lucide-react';
import { contact } from '@/content/site';
import { SubmissionForm } from './submission-form';

const areas = [
  { icon: Braces, title: 'Engineering', description: 'Frontend, backend and full stack development.' },
  { icon: BrainCircuit, title: 'AI & security', description: 'Machine learning, AI engineering and cybersecurity.' },
  { icon: Users, title: 'People & growth', description: 'Human resources and business development.' },
] as const;

export function Hiring() {
  return <section className="section hiring-section" id="hiring" aria-labelledby="hiring-heading">
    <div className="shell opportunity-grid">
      <div className="hiring-copy">
        <p className="eyebrow"><span className="small-line"/> BUILD WITH US</p>
        <h2 id="hiring-heading">Great ideas need<br/> <span className="accent-text">great people.</span></h2>
        <p className="hiring-description">Bring your curiosity, creativity and skills to Dev Innovations Labs. Discover how you can help shape meaningful technology and grow with us.</p>
        <div className="hiring-areas">
          {areas.map(({icon: Icon, title, description}) => <div className="hiring-area" key={title}><span className="hiring-icon"><Icon size={22} strokeWidth={1.6} aria-hidden="true"/></span><div><h3>{title}</h3><p>{description}</p></div></div>)}
        </div>
        <p className="hiring-note">Explore the roles that match your skills. Our team reviews applications against available opportunities and shares next steps with shortlisted applicants.</p>
        <a className="text-link" href={`mailto:${contact.email}?subject=Career%20inquiry`}>Contact our hiring team <ArrowUpRight size={16} aria-hidden="true"/></a>
      </div>
      <SubmissionForm kind="hiring"/>
    </div>
  </section>;
}
