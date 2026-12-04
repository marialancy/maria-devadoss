// Edit this file to update the site's content.

export const profile = {
  name: 'Maria Devadoss',
  role: 'Senior Software Engineer · Frontend · United States',
  pitch:
    'Senior frontend engineer with experience in AI-assisted editors, research tools used by millions, and fintech. I focus on performance, accessibility and interfaces that stay simple as products grow.',
  email: 'mariadevadoss@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/maria-lancy/',
  linkedinLabel: 'in/maria-lancy',
};

export const highlights = [
  { value: 'Since 2016', label: 'building web apps across four companies' },
  { value: 'Millions', label: 'of students and researchers on JSTOR' },
  { value: '+10%', label: 'onboarding completion from A/B tests' },
  { value: '+4%', label: 'retention after user interviews' },
];

export type Project = {
  title: string;
  description: string;
  status: 'live' | 'soon';
  tags: string[];
  href?: string; // set once the project is live
  thumb: 'sketch' | 'editor' | 'chat' | 'chart' | 'pdf';
  image?: string; // screenshot in public/projects/, replaces the line drawing
};

export const projects: Project[] = [
  {
    title: 'Photo to Pencil Sketch',
    description: 'Turn any photo into a pencil drawing. Runs fully in your browser, nothing is uploaded.',
    status: 'live',
    tags: ['Canvas', 'Web Workers', 'TypeScript'],
    thumb: 'sketch',
    image: 'projects/pencil-sketcher.png',
    href: 'https://marialancy.github.io/pencil-sketcher/',
  },
  {
    title: 'Compound Interest Calculator',
    description: 'See how savings grow over time with adjustable rate, term and contributions.',
    status: 'live',
    tags: ['JavaScript', 'Charts'],
    thumb: 'chart',
    image: 'projects/compound-interest.png',
    href: 'https://marialancy.github.io/compound-interest-calculator/',
  },
  {
    title: 'PDF Toolkit',
    description: 'Read, search, organize, merge, split, convert and annotate PDFs. Everything stays on your device.',
    status: 'live',
    tags: ['pdf.js', 'pdf-lib', 'TypeScript'],
    thumb: 'pdf',
    image: 'projects/pdf-toolkit.png',
    href: 'https://marialancy.github.io/pdf-toolkit/',
  },
  {
    title: 'AI Page Editor',
    description: 'A small editor where an agent proposes changes while you keep editing. Edits merge, nothing gets overwritten.',
    status: 'soon',
    tags: ['TypeScript', 'Undo history'],
    thumb: 'editor',
  },
  {
    title: 'Chat with a PDF',
    description: 'Ask questions about a document and get answers with the source passages. On-device search and model.',
    status: 'soon',
    tags: ['pdf.js', 'Transformers.js'],
    thumb: 'chat',
  },
];

export const experience = [
  {
    when: 'Jan 2026 – Present',
    title: 'Senior Software Engineer II',
    company: 'HubSpot',
    bullets: [
      'Built the AI content editor: infinite canvas, side-panel assistant, reusable components and brand kits.',
      "Wrote the pipeline that takes the agent's layout changes and reconciles them with the user's concurrent edits.",
      'Built autosave, publish and preview, with versioned writes and restore from history.',
    ],
  },
  {
    when: 'May 2023 – Jan 2026',
    title: 'Senior Software Engineer',
    company: 'ITHAKA, JSTOR',
    bullets: [
      'Shipped features in a Module Federation micro-frontend setup across React and Vue, used by millions.',
      'Built a RAG research assistant for summaries, Q&A and semantic search over academic documents.',
      'Built features to WCAG guidelines. Ran user interviews that led to a 4% lift in retention. Moved browser tests to Playwright and cut pipeline time.',
    ],
  },
  {
    when: 'Oct 2020 – Apr 2023',
    title: 'Senior Front-End Engineer',
    company: 'Snap Finance',
    bullets: [
      'Migrated a legacy AngularJS app to modern Angular and improved page load speed.',
      'Ran A/B tests that raised onboarding completion by 10%. Built a PCI-compliant payments portal.',
      'Led and mentored a team of front-end developers.',
    ],
  },
  {
    when: 'Aug 2016 – Aug 2018',
    title: 'Web/UI Developer',
    company: 'Cognizant',
    bullets: ['Built scalable Angular single-page apps with lazy loading, AOT compilation and REST integrations.'],
  },
];

export const skills = [
  { group: 'Frameworks', items: ['React', 'Angular', 'Vue.js'] },
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Python'] },
  { group: 'Testing & quality', items: ['Playwright', 'Jest', 'WCAG'] },
  { group: 'Monitoring & data', items: ['Sentry', 'New Relic', 'Grafana', 'Amplitude', 'Databricks'] },
];
