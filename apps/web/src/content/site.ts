type NavItem = Readonly<{ label: string; href: `#${string}` }>;
type Service = Readonly<{ slug: string; icon: 'code' | 'mobile' | 'ai' | 'product' | 'cloud' | 'web3'; title: string; description: string; tags: readonly string[] }>;
type Project = Readonly<{ title: string; category: string; description: string; image: string; alt: string; url: string; theme: 'warm' | 'blue' | 'violet'; destination: 'website' | 'github' | 'store' }>;

export const site = {
  name: 'Dev Innovations Labs',
  url: 'https://devinnovations.co.in/',
  title: 'Digital Product Engineering | Dev Innovations Labs',
  description: 'Dev Innovations Labs designs, builds and scales web, mobile, AI and Web3 products, from early ideas to dependable digital experiences.',
} as const;

export const navigation = [
  { label: 'Services', href: '#services' },
  { label: 'Our work', href: '#work' },
  { label: 'Products', href: '#products' },
  { label: 'Our process', href: '#process' },
  { label: 'About', href: '#about' },
] as const satisfies readonly NavItem[];

export const services = [
  { slug: 'web-development', icon: 'code', title: 'Web development', description: 'Fast, accessible websites and robust web applications, engineered for real business needs.', tags: ['Web apps', 'Next.js', 'E-commerce'] },
  { slug: 'mobile-app-development', icon: 'mobile', title: 'Mobile app development', description: 'Thoughtful Android and iOS experiences, built around usability, reliability and performance.', tags: ['Android', 'iOS', 'Cross-platform'] },
  { slug: 'ai-automation', icon: 'ai', title: 'AI & automation', description: 'Practical AI features and intelligent workflows that solve problems worth solving.', tags: ['AI integration', 'Automation', 'LLMs'] },
  { slug: 'product-engineering', icon: 'product', title: 'Product engineering & UI/UX', description: 'Turn a promising idea into a validated, intuitive digital product, from discovery to delivery.', tags: ['Product design', 'MVP', 'Prototyping'] },
  { slug: 'cloud-devops', icon: 'cloud', title: 'Cloud & DevOps', description: 'A dependable infrastructure foundation with deployment, observability and growth in mind.', tags: ['Cloud', 'CI/CD', 'Backend'] },
  { slug: 'web3-blockchain', icon: 'web3', title: 'Web3 & blockchain', description: 'Explore purposeful decentralized experiences with a focus on secure engineering and usability.', tags: ['Blockchain', 'dApps', 'Web3'] },
] as const satisfies readonly Service[];

export type ServiceSlug = typeof services[number]['slug'];
export type ServiceSummary = typeof services[number];
export const serviceHref = (slug: ServiceSlug) => `/services/${slug}` as const;

export const legacyServiceAliases = {
  webdevelopment: 'web-development',
  mobiledevelopment: 'mobile-app-development',
  aimachinelearning: 'ai-automation',
  cloudsolutions: 'cloud-devops',
} as const satisfies Record<string, ServiceSlug>;

export type NavigationContext = 'home' | 'services';

export function navigationHref(href: `#${string}`, context: NavigationContext = 'home') {
  if (context === 'home' || href === '#contact') return href;
  return href === '#services' ? '/services' : `/${href}`;
}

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
  { title: 'Discover', description: 'Understand the problem, the people and what success actually means.' },
  { title: 'Design', description: 'Shape the experience, validate the direction and prototype the important parts.' },
  { title: 'Build & validate', description: 'Engineer a reliable foundation, then test the product against real use cases.' },
  { title: 'Launch & improve', description: 'Release thoughtfully, learn from feedback and keep making the product better.' },
] as const;

export const contact = {
  email: 'hr@devinnovations.co.in',
  whatsapp: 'https://api.whatsapp.com/send/?phone=%2B917973977956&text=Hello%2C+I+would+like+to+discuss+a+project%21&type=phone_number&app_absent=0',
  linkedin: 'https://in.linkedin.com/company/devinnovations-india',
  github: 'https://github.com/DevInnovationsLabs',
  instagram: 'https://www.instagram.com/dev_innovations_labs/',
} as const;
