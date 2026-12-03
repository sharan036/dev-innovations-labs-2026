type NavItem = Readonly<{ label: string; href: `#${string}` }>;
type Service = Readonly<{ icon: 'code' | 'mobile' | 'ai' | 'product' | 'cloud' | 'web3'; title: string; description: string; tags: readonly string[] }>;
type Project = Readonly<{ title: string; category: string; description: string; image: string; alt: string; url: string; theme: 'warm' | 'blue' | 'violet'; destination: 'website' | 'github' | 'store' }>;

export const site = {
  name: 'Dev Innovations Labs',
  url: 'https://devinnovations.co.in/',
  title: 'Web, Mobile, AI & Web3 Product Engineering | Dev Innovations Labs',
  description: 'Dev Innovations Labs helps startups and enterprises build scalable web, mobile, AI and Web3 solutions through thoughtful design and reliable product engineering.',
} as const;

// Preferred search-result site name; use the canonical domain as the fallback.
export const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
  alternateName: new URL(site.url).hostname,
} as const;

export const navigation = [
  { label: 'Services', href: '#services' },
  { label: 'Our work', href: '#work' },
  { label: 'Products', href: '#products' },
  { label: 'Our process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Hiring', href: '#hiring' },
] as const satisfies readonly NavItem[];

export const services = [
  { icon: 'code', title: 'Web development', description: 'Build fast, accessible websites and scalable web applications that support your business goals.', tags: ['Web apps', 'Next.js', 'E-commerce'] },
  { icon: 'mobile', title: 'Mobile app development', description: 'Create engaging Android and iOS experiences with intuitive design, reliability and performance.', tags: ['Android', 'iOS', 'Cross-platform'] },
  { icon: 'ai', title: 'AI & automation', description: 'Unlock new possibilities with practical AI integrations and intelligent automation that streamline everyday workflows.', tags: ['AI integration', 'Automation', 'LLMs'] },
  { icon: 'product', title: 'Product engineering & UI/UX', description: 'Bring your vision to life with thoughtful product design, intuitive interfaces and validated prototypes.', tags: ['Product design', 'MVP', 'Prototyping'] },
  { icon: 'cloud', title: 'Cloud & DevOps', description: 'Build a dependable cloud foundation with streamlined deployments, observability and room to grow.', tags: ['Cloud', 'CI/CD', 'Backend'] },
  { icon: 'web3', title: 'Web3 & blockchain', description: 'Create decentralized digital experiences with secure engineering, blockchain innovation and intuitive usability.', tags: ['Blockchain', 'dApps', 'Web3'] },
] as const satisfies readonly Service[];

export const projects: readonly Project[] = [
  { title: 'HeartFelt', category: 'Mobile & web application', description: 'Digital keepsakes designed to preserve the moments that matter.', image: '/work/heartfelt.jpg', alt: 'HeartFelt live homepage showing digital memorials and QR albums', url: 'https://theheartfelt.in/', theme: 'warm', destination: 'website' },
  { title: 'TheROAC', category: 'Career & learning platform', description: 'A platform for discovering jobs and internships, building practical skills and tracking applications.', image: '/work/roac.jpg', alt: 'TheROAC live homepage showing career opportunities and learning pathways', url: 'https://www.theroac.com/', theme: 'blue', destination: 'website' },
  { title: 'DIL Agent', category: 'Agent web application', description: 'Explore the Dev Innovations Labs Agent web experience.', image: '/work/agent.svg', alt: 'Concept illustration of a connected agent network', url: 'https://agent.devinnovations.co.in/', theme: 'blue', destination: 'website' },
  { title: 'LeadOps', category: 'Business automation', description: 'A lead-management tool for importing contacts and organizing WhatsApp and email follow-ups.', image: '/work/leadops.svg', alt: 'Concept illustration of a lead follow-up workflow', url: 'https://sharan036.github.io/LeadOps/', theme: 'warm', destination: 'website' },
  { title: 'ChatBridge', category: 'AI productivity · Chrome extension', description: 'A conversation handoff tool for exporting and continuing AI chats across ChatGPT, Claude and Gemini.', image: '/work/chatbridge.svg', alt: 'Concept illustration of conversation threads connected by a bridge', url: 'https://chromewebstore.google.com/detail/gjplnkmabalogapddcpmpmncmidkmdkl?utm_source=item-share-cb', theme: 'blue', destination: 'store' },
  { title: 'MODRAN', category: 'Web3 · Research prototype', description: 'A decentralized lending prototype exploring SoulBound identity, simulated credit scoring and gasless transactions.', image: '/work/modran.svg', alt: 'Concept illustration of tokens and connected blockchain nodes', url: 'https://soulbound-flare.vercel.app/', theme: 'violet', destination: 'website' },
];

export const products = [{
  title: 'Purrcels',
  category: 'Our own product · Mobile game',
  description: 'A cozy cat-themed logic puzzle that combines thoughtful challenges, playful design and the joy of finding the right solution.',
  url: 'https://purrcels.devinnovations.co.in/',
}] as const;

export const process = [
  { title: 'Discover', description: 'Align on your goals, audience and opportunities to create a clear roadmap.' },
  { title: 'Design', description: 'Bring your vision to life through thoughtful design and validated prototypes.' },
  { title: 'Build & validate', description: 'Build a reliable, scalable foundation and validate it through real use cases.' },
  { title: 'Launch & improve', description: 'Launch with confidence, learn from feedback and evolve your product alongside your business.' },
] as const;

export const contact = {
  email: 'hr@devinnovations.co.in',
  whatsapp: 'https://api.whatsapp.com/send/?phone=%2B917973977956&text=Hello%2C+I+would+like+to+discuss+a+project%21&type=phone_number&app_absent=0',
  linkedin: 'https://in.linkedin.com/company/devinnovations-india',
  github: 'https://github.com/DevInnovationsLabs',
  instagram: 'https://www.instagram.com/dev_innovations_labs/',
} as const;
