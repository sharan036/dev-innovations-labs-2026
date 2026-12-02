import { Code2, Smartphone, Sparkles, Boxes, Cloud, Network, type LucideIcon } from 'lucide-react';
import type { ServiceSummary } from '@/content/site';

const icons: Readonly<Record<ServiceSummary['icon'], LucideIcon>> = {
  code: Code2, mobile: Smartphone, ai: Sparkles, product: Boxes, cloud: Cloud, web3: Network,
};

export function ServiceGlyph({ icon, size = 26 }: Readonly<{ icon: ServiceSummary['icon']; size?: number }>) {
  const Icon = icons[icon];
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true"/>;
}

export function ServiceOrb({ icon }: Readonly<{ icon: ServiceSummary['icon'] }>) {
  return <div className="service-orb" aria-hidden="true"><div className="service-icon"><ServiceGlyph icon={icon} size={39}/></div></div>;
}
