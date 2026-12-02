export type Position = Readonly<{ id: string; title: string; department: string; level: 'Fresher' | 'Experienced'; location: 'Remote' }>;

// IDs and titles preserved from the legacy Careers page for the existing hiring integration.
// Availability is not asserted: these are areas of interest until each opening is confirmed.
export const positions = [
  { id: 'FE-FRESHER', title: 'Frontend Developer (React / Next.js)', department: 'Engineering', level: 'Fresher', location: 'Remote' },
  { id: 'FE-EXP', title: 'Senior Frontend Developer', department: 'Engineering', level: 'Experienced', location: 'Remote' },
  { id: 'BE-FRESHER', title: 'Backend Developer (Node.js)', department: 'Engineering', level: 'Fresher', location: 'Remote' },
  { id: 'BE-EXP', title: 'Senior Backend Developer', department: 'Engineering', level: 'Experienced', location: 'Remote' },
  { id: 'FS-EXP', title: 'Full Stack Developer', department: 'Engineering', level: 'Experienced', location: 'Remote' },
  { id: 'ML-FRESHER', title: 'Machine Learning Engineer', department: 'AI & Data', level: 'Fresher', location: 'Remote' },
  { id: 'AI-EXP', title: 'AI Engineer', department: 'AI & Data', level: 'Experienced', location: 'Remote' },
  { id: 'CS-EXP', title: 'Cyber Security Analyst', department: 'Security', level: 'Experienced', location: 'Remote' },
  { id: 'HR-FRESHER', title: 'HR Executive', department: 'Human Resources', level: 'Fresher', location: 'Remote' },
  { id: 'BDE-FRESHER', title: 'Business Development Executive', department: 'Sales', level: 'Fresher', location: 'Remote' },
] as const satisfies readonly Position[];
