type NavItem = Readonly<{ label: string; href: `#${string}` }>;
type Service = Readonly<{ icon: 'code' | 'mobile' | 'ai' | 'product' | 'cloud' | 'web3'; title: string; description: string; tags: readonly string[] }>;
type Project = Readonly<{ title: string; category: string; description: string; image: string; alt: string; url: string; theme: 'warm' | 'blue' | 'violet' }>;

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
  { icon: 'code', title: 'Web development', description: 'Fast, accessible websites and robust web applications, engineered for real business needs.', tags: ['Web apps', 'Next.js', 'E-commerce'] },
  { icon: 'mobile', title: 'Mobile app development', description: 'Thoughtful Android and iOS experiences, built around usability, reliability and performance.', tags: ['Android', 'iOS', 'Cross-platform'] },
  { icon: 'ai', title: 'AI & automation', description: 'Practical AI features and intelligent workflows that solve problems worth solving.', tags: ['AI integration', 'Automation', 'LLMs'] },
  { icon: 'product', title: 'Product engineering & UI/UX', description: 'Turn a promising idea into a validated, intuitive digital product, from discovery to delivery.', tags: ['Product design', 'MVP', 'Prototyping'] },
  { icon: 'cloud', title: 'Cloud & DevOps', description: 'A dependable infrastructure foundation with deployment, observability and growth in mind.', tags: ['Cloud', 'CI/CD', 'Backend'] },
  { icon: 'web3', title: 'Web3 & blockchain', description: 'Explore purposeful decentralized experiences with a focus on secure engineering and usability.', tags: ['Blockchain', 'dApps', 'Web3'] },
] as const satisfies readonly Service[];

export const projects = [
  { title: 'HeartFelt', category: 'Mobile & web application', description: 'Digital keepsakes designed to preserve the moments that matter.', image: '/work/heartfelt.png', alt: 'HeartFelt website project screenshot', url: 'https://theheartfelt.in/', theme: 'warm' },
  { title: 'ROAC', category: 'Marketplace platform', description: 'A multi-vendor marketplace bringing commerce and connected experiences together.', image: '/work/roac.png', alt: 'Rise of All Carriers website project screenshot', url: 'https://www.theroac.com/', theme: 'blue' },
  { title: 'Neuros', category: 'AI-focused web application', description: 'A contemporary web experience focused on artificial intelligence.', image: '/work/neuros.png', alt: 'Neuros website project screenshot', url: 'https://neurosai.in/home/', theme: 'violet' },
] as const satisfies readonly Project[];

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
