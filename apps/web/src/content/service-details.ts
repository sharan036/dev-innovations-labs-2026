import type { ServiceSlug } from './site';

type ScopeItem = Readonly<{ title: string; description: string }>;
type ServiceDetail = Readonly<{
  intro: string;
  challenge: string;
  deliverables: readonly ScopeItem[];
  useCases: readonly ScopeItem[];
  faq: readonly Readonly<{ question: string; answer: string }>[];
  related: readonly string[];
}>;

/** Proposed scope information for the six published capabilities, not contracted deliverables or outcome guarantees. */
export const serviceDetails = {
  'web-development': {
    intro: 'Build a web experience that feels effortless to use and is engineered to evolve with your business. We align design, development and delivery around the people your website serves.',
    challenge: 'A website needs more than polished screens. It must remain useful across devices, load efficiently, communicate your offer and support the features your business actually needs.',
    deliverables: [
      { title: 'Websites & landing pages', description: 'Responsive, accessible pages with clear content hierarchy, intuitive navigation and technical SEO foundations.' },
      { title: 'Web applications', description: 'Purpose-built application flows, reusable interfaces and server integrations scoped to your requirements.' },
      { title: 'Commerce experiences', description: 'Product discovery, catalog and checkout journeys with payment integrations evaluated for each project.' },
      { title: 'Testing & launch readiness', description: 'Browser and device verification, performance checks and a practical handover for ongoing maintenance.' },
    ],
    useCases: [
      { title: 'Launch a new business', description: 'Establish a credible digital presence and give customers a clear route to contact or purchase.' },
      { title: 'Modernize an existing website', description: 'Improve usability and structure while planning how to retain important URLs and content.' },
      { title: 'Build an operational tool', description: 'Bring repeatable tasks, data and everyday workflows into one purpose-built web experience.' },
    ],
    faq: [
      { question: 'Can you improve an existing website instead of rebuilding it?', answer: 'Yes. Discovery starts with the current code, content, user journeys and constraints. We can recommend focused improvements or a phased rebuild based on what is worth preserving.' },
      { question: 'Will the website be responsive and search-friendly?', answer: 'Responsive layouts, accessible navigation, meaningful metadata and rendered content are part of the web development approach. Search rankings are not guaranteed.' },
      { question: 'How are timeline and cost decided?', answer: 'We define scope after discussing the important routes, features, assets and integrations. Estimates depend on complexity, existing systems and the agreed release plan.' },
    ],
    related: ['HeartFelt', 'TheROAC'],
  },
  'mobile-app-development': {
    intro: 'Create mobile experiences built around everyday use, clear interactions and a dependable foundation. We plan Android, iOS and cross-platform delivery around the audience and product requirements.',
    challenge: 'A mobile product has to work beyond the first impression: changing screen sizes, unreliable connectivity, platform behavior and updates can all affect how people experience it.',
    deliverables: [
      { title: 'Mobile experience design', description: 'Map onboarding, core journeys and reusable components around natural touch interactions and device constraints.' },
      { title: 'Application engineering', description: 'Build feature flows with an appropriate native or cross-platform approach, chosen after discovery.' },
      { title: 'Integration & offline planning', description: 'Define identity, data synchronization, connectivity behavior and external integration boundaries for the app.' },
      { title: 'Release & regression testing', description: 'Check representative devices and states, app updates and store submission requirements before release.' },
    ],
    useCases: [
      { title: 'Customer-facing apps', description: 'Give people a focused mobile way to discover, use and return to your product.' },
      { title: 'Connected field workflows', description: 'Design dependable ways to capture information or complete tasks on the move.' },
      { title: 'New product prototypes', description: 'Validate the essential journey before investing in a larger application.' },
    ],
    faq: [
      { question: 'Should we choose native or cross-platform?', answer: 'The choice depends on platform features, performance expectations, existing skills and long-term maintenance. We evaluate the options during discovery.' },
      { question: 'Can an app work with an existing backend?', answer: 'Yes, where the backend provides suitable authorized interfaces. We review authentication, API contracts, network behavior and data integrity first.' },
      { question: 'Do you support app store preparation?', answer: 'Release planning can include testing, build preparation and store submission requirements. Store acceptance, policies and account approval remain subject to each platform.' },
    ],
    related: ['Purrcels', 'HeartFelt'],
  },
  'ai-automation': {
    intro: 'Use AI where it genuinely improves a workflow, not simply because it is available. We help define useful automation, integrate appropriate models and plan the human review needed for reliable results.',
    challenge: 'Repeated manual work can make a process slow, but automating the wrong step creates new problems. Start with a measurable need, suitable data and clear limits on what the system should do.',
    deliverables: [
      { title: 'Workflow discovery', description: 'Identify repetitive steps, appropriate inputs and the places where a person should remain in control.' },
      { title: 'AI feature integration', description: 'Connect task-appropriate models and application interfaces with explicit data handling and fallback behavior.' },
      { title: 'Practical automation', description: 'Build structured handoffs, classification or assistance workflows around a defined operating process.' },
      { title: 'Evaluation & safeguards', description: 'Test representative examples, failure cases, output quality and review steps before broadening use.' },
    ],
    useCases: [
      { title: 'Internal team assistance', description: 'Help people find, organize or summarize information within an authorized workflow.' },
      { title: 'Customer workflow support', description: 'Reduce repeatable steps while maintaining review and escalation routes.' },
      { title: 'Productivity features', description: 'Add carefully scoped AI functionality to an existing digital product.' },
    ],
    faq: [
      { question: 'Do all projects need an AI model?', answer: 'No. A simple rule, search or conventional software workflow may solve the problem more predictably. We compare options against the actual need.' },
      { question: 'How do you handle sensitive information?', answer: 'Data access, retention, model-provider terms and human review need to be agreed before implementation. We avoid sending sensitive data to unapproved services.' },
      { question: 'Can AI outputs be guaranteed to be correct?', answer: 'No. AI can produce incorrect results. Evaluation, bounded tasks, user review and meaningful fallback behavior help reduce risk.' },
    ],
    related: ['DIL Agent', 'ChatBridge', 'LeadOps'],
  },
  'product-engineering': {
    intro: 'Turn a product idea into a clear, usable experience with a considered technical foundation. Connect research, interface design and engineering so the decisions made early support the product you want to build.',
    challenge: 'A product can look convincing without solving the right problem. The biggest early risk is spending time on features before understanding the audience, core journey and evidence of demand.',
    deliverables: [
      { title: 'Product discovery', description: 'Clarify the audience, problems, priorities and success criteria before making larger implementation decisions.' },
      { title: 'UX & interface design', description: 'Design user journeys, wireframes and cohesive interface components with accessibility and responsive use in mind.' },
      { title: 'Prototype & MVP', description: 'Validate important interactions in a prototype, then scope the smallest useful implementation.' },
      { title: 'Engineering & iteration', description: 'Translate approved designs into a maintainable foundation and prioritize improvements informed by testing.' },
    ],
    useCases: [
      { title: 'A new product idea', description: 'Move from early assumptions to a testable product direction.' },
      { title: 'A clunky user experience', description: 'Identify friction in the core journey and redesign the flows that matter.' },
      { title: 'A growing application', description: 'Create consistent patterns and a roadmap for evolving features responsibly.' },
    ],
    faq: [
      { question: 'Can we start with just a prototype?', answer: 'Yes. A focused discovery and prototype phase can help you decide what to build before committing to the full engineering scope.' },
      { question: 'Do you work with existing product designs?', answer: 'Yes. We can review the supplied files, component patterns and key journeys, then align implementation with an agreed design direction.' },
      { question: 'What is included in an MVP?', answer: 'The MVP scope is defined around a useful end-to-end journey and the learning you need. It does not automatically include every feature on a long-term roadmap.' },
    ],
    related: ['Purrcels', 'HeartFelt'],
  },
  'cloud-devops': {
    intro: 'Establish a reliable foundation for developing, operating and updating digital products. We approach cloud and delivery workflows with the application’s actual workload, security boundaries and maintenance needs in mind.',
    challenge: 'Unclear deployment steps, fragile configuration and limited visibility can make even a well-built application difficult to operate. A dependable foundation starts with a documented and repeatable release process.',
    deliverables: [
      { title: 'Architecture planning', description: 'Review workload, data flow, environment requirements and deployment options against project constraints.' },
      { title: 'Deployment workflows', description: 'Define repeatable build and release steps with appropriate environment separation and rollback planning.' },
      { title: 'Backend & infrastructure', description: 'Scope service boundaries, runtime configuration, data access and operational responsibilities.' },
      { title: 'Observability & handover', description: 'Plan health checks, useful logging, monitoring and documentation for ongoing operation.' },
    ],
    useCases: [
      { title: 'Launch infrastructure', description: 'Prepare an application’s first controlled release environment.' },
      { title: 'Improve delivery reliability', description: 'Reduce manual release steps and make verification repeatable.' },
      { title: 'Plan a migration', description: 'Assess compatibility, data safety and rollback options before changing live systems.' },
    ],
    faq: [
      { question: 'Can you work with our current hosting?', answer: 'We first review the existing runtime, access model, contracts and constraints. Recommendations may retain the current host or propose a separately approved change.' },
      { question: 'Will you migrate production data immediately?', answer: 'No. Any migration needs an approved plan, compatible data handling, verification and rollback criteria before production changes are made.' },
      { question: 'Does this include ongoing support?', answer: 'Operational responsibility, maintenance frequency and support expectations are agreed for each engagement rather than assumed.' },
    ],
    related: [],
  },
  'web3-blockchain': {
    intro: 'Explore decentralized application ideas with a clear purpose, understandable user experience and carefully defined technical boundaries. We evaluate when a blockchain is useful and when a simpler architecture makes more sense.',
    challenge: 'A decentralized product introduces important decisions about identity, transactions, trust and security. Those decisions should be tested before a prototype is treated as a production financial or identity system.',
    deliverables: [
      { title: 'Use-case & architecture review', description: 'Evaluate the reason for decentralization, target network, data boundaries and alternative architectures.' },
      { title: 'dApp interface engineering', description: 'Design understandable transaction and wallet interaction flows, including rejection and failure states.' },
      { title: 'Prototype development', description: 'Build bounded proof-of-concept features to evaluate assumptions without claiming production readiness.' },
      { title: 'Testing & release assessment', description: 'Identify contract review, network testing, dependency and security requirements before a public release.' },
    ],
    useCases: [
      { title: 'Decentralized application ideas', description: 'Validate whether distributed trust brings a meaningful benefit to the experience.' },
      { title: 'Identity & credential concepts', description: 'Explore verification and consent flows with appropriate privacy boundaries.' },
      { title: 'Research prototypes', description: 'Test hypotheses with clearly labeled simulations before relying on them in real-world decisions.' },
    ],
    faq: [
      { question: 'Does every product benefit from blockchain?', answer: 'No. We compare the intended trust model and operational complexity with conventional architecture options before recommending a direction.' },
      { question: 'Are prototypes ready for real asset transactions?', answer: 'Not automatically. Production use involving real assets or sensitive identity requires separate security, compliance and release review.' },
      { question: 'Can you help test a Web3 concept?', answer: 'Yes, a scoped prototype can explore the wallet experience, architecture and interaction assumptions in a controlled environment.' },
    ],
    related: ['MODRAN'],
  },
} as const satisfies Record<ServiceSlug, ServiceDetail>;
