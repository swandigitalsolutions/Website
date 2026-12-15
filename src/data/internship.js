// Everything here is drawn directly from the Swan Industry Internship
// Programme deck (Swan_Company_Profile_and_Internship_Programme.pptx),
// slides 8–14. Keep copy and facts in sync with that source.

export const DIFFERENTIATORS = [
  {
    title: 'Follows the VTU framework',
    desc: 'A structured internship that follows the VTU internship framework and documentation. Formal VTU registration is in progress.',
  },
  {
    title: 'Direct industry exposure',
    desc: 'Students work inside real companies across various domains and industries.',
  },
  {
    title: 'Stipend from Swan',
    desc: 'Interns receive a stipend paid by Swan, so the host company carries no stipend cost.',
  },
  {
    title: 'Permanent job + salary hike',
    desc: 'Interns whose work is good move to permanent employment with a salary hike.',
    footnote: 'Employment and salary hike depend on performance, evaluation and available openings.',
  },
]

export const JOURNEY = [
  { title: 'Student registers', desc: 'Share your branch, skills and areas of interest.' },
  { title: 'Skill check and training', desc: 'A short skill check, then hands-on onboarding with the Swan team.' },
  { title: 'Matched to an industry domain', desc: 'A real company in your field.' },
  { title: 'Paid practical internship', desc: 'Real tasks, deadlines and mentors.' },
  { title: 'Evaluation by the company', desc: 'The host company reviews your performance.' },
  { title: 'Permanent role', desc: 'Strong performers can move to a permanent job with a salary hike.' },
]

export const DOMAINS = [
  {
    title: 'Electronics & Electrical',
    desc: 'Embedded systems, IoT, PCB, testing, PLC and industrial automation, maintenance.',
  },
  {
    title: 'Computer Science & AI',
    desc: 'Software and web development, databases, cloud, AI / ML, data analytics.',
  },
  {
    title: 'Mechanical & Civil',
    desc: 'CAD, manufacturing, production, quality, surveying and site operations.',
  },
  {
    title: 'Business & Digital',
    desc: 'Digital marketing, content, analytics, operations and client support.',
  },
]

export const COMPANY_BENEFITS = [
  { title: 'No stipend cost', desc: 'Swan pays the intern stipend. You provide the work and guidance.' },
  { title: 'Try before you hire', desc: 'Work with an intern for the full period, then hire the best.' },
  { title: 'Pre-screened interns', desc: 'Swan assesses and prepares students before they reach you.' },
  { title: 'Real work gets done', desc: 'Interns support live tasks and projects in your teams.' },
  { title: 'Less hiring effort', desc: 'Swan coordinates documents, attendance and evaluation.' },
  { title: 'Long-term talent pipeline', desc: 'A steady link to colleges and fresh talent for future needs.' },
]

export const RESPONSIBILITIES = {
  swan: {
    label: 'Swan handles',
    items: [
      'Student registration and screening',
      'Pre-internship preparation',
      'Stipend payment',
      'Coordination and monitoring',
      'Documentation and certificates',
    ],
  },
  partner: {
    label: 'Your company provides',
    items: [
      'A real workplace and task allocation',
      'A mentor or supervisor',
      'Attendance confirmation',
      'Evaluation and feedback',
      'Hiring decision for strong performers',
    ],
  },
}

export const CREDENTIALS = [
  {
    title: 'MSME / Udyam certified',
    desc: 'Registered under UDYAM-KR-02-0137825, a verified, government-recognised business.',
    status: 'Verified',
  },
  {
    title: 'VTU registration',
    desc: 'Formal registration under VTU is underway, so VTU students can claim this internship toward their university requirement.',
    status: 'In progress',
  },
  {
    title: 'Certificate of internship',
    desc: 'Every intern who completes the programme receives a signed completion certificate for their academic and professional record.',
    status: 'On completion',
  },
]

export const PILOT_STEPS = [
  { title: 'Meet', desc: 'Understand your needs' },
  { title: 'Pilot', desc: 'One intern or one small batch' },
  { title: 'Review', desc: 'Your feedback, then scale' },
]

export const AUDIENCES = {
  student: {
    label: 'For students',
    headline: 'Industry work that counts toward your degree and your career',
    sub: 'Register once, train with us, then step into a real company in your field. The internship is paid, follows the VTU framework and can lead to a job offer if your work earns it.',
    cta: 'Register your interest',
    brief: 'Internship enquiry: Student\nI would like to register for the Swan Industry Internship Programme.\nMy college, branch and semester: ',
  },
  company: {
    label: 'For companies',
    headline: 'A pre-screened talent pipeline with no stipend cost',
    sub: 'Host a Swan-prepared intern on real work in your team. We cover the stipend, the paperwork and the coordination. You decide who you keep.',
    cta: 'Partner with Swan',
    brief: 'Internship enquiry: Hiring partner\nWe would like to host Swan Industry Internship Programme interns at our company.\nOur company and the roles we need: ',
  },
}
