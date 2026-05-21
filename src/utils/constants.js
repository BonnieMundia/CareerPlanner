export const DEFAULT_PROFILE = {
  name: 'Boniface Mundia',
  initials: 'BM',
  skills: [
    'Electrical Engineering', 'Electronic Engineering', 'Telecommunications',
    'Networking', 'RF Signals', 'Microwave Engineering', 'Fiber Optics',
    'Python', 'React', 'Data Analysis', 'Project Management'
  ],
  preferredTitles: [
    'Electrical Engineer', 'Electronic Engineer', 'Telecommunications Engineer',
    'Network Engineer', 'IP Engineer', 'Software Engineer', 'Full Stack Developer',
    'Data Analyst', 'Project Manager'
  ],
  experienceLevel: 'junior_mid',
  locationPreferences: ['Kenya', 'Remote', 'Worldwide'],
  targetSalary: null,
  targetCompanies: ['Safaricom', 'Airtel', 'Nokia', 'Ericsson', 'Huawei', 'Liquid Telecom', 'Microsoft', 'Google'],
  onboardingComplete: false,
  notificationsEnabled: false,
  createdAt: null
}

export const SKILL_KEYWORDS = {
  'Electrical Engineering': ['electrical', 'circuit', 'embedded', 'power system', 'pcb', 'schematic', 'plc', 'scada', 'ee', 'electrotechnical'],
  'Electronic Engineering': ['electronics', 'electronic', 'firmware', 'hardware', 'microcontroller', 'fpga', 'vhdl', 'verilog', 'arduino'],
  'Telecommunications': ['telecom', 'telecommunications', '5g', 'lte', '4g', '3g', 'gsm', 'voip', 'sip', 'pstn', 'ims', 'nsa', 'sa', 'nr', 'ran', 'core network'],
  'Networking': ['network', 'cisco', 'router', 'switch', 'bgp', 'ospf', 'tcp/ip', 'lan', 'wan', 'mpls', 'vlan', 'sdwan', 'network engineer', 'ccna', 'ccnp'],
  'RF Signals': ['rf', 'radio frequency', 'microwave', 'antenna', 'spectrum', 'propagation', 'rf engineer', 'transmission', 'satellite', 'mimo'],
  'Microwave Engineering': ['microwave', 'mw link', 'point to point', 'backhaul', 'ericsson mini-link', 'huawei optix'],
  'Fiber Optics': ['fiber', 'fibre', 'optical', 'dwdm', 'ftth', 'otn', 'wdm', 'sdh', 'pdh', 'gpon', 'epon', 'splice'],
  'Python': ['python', 'django', 'flask', 'fastapi', 'pandas', 'numpy', 'scipy', 'matplotlib', 'jupyter'],
  'React': ['react', 'reactjs', 'jsx', 'tsx', 'redux', 'next.js', 'nextjs', 'hooks'],
  'Data Analysis': ['data analysis', 'data analytics', 'tableau', 'power bi', 'sql', 'pandas', 'excel', 'bi analyst', 'data visualization'],
  'Project Management': ['project management', 'pmp', 'agile', 'scrum', 'prince2', 'stakeholder', 'jira', 'confluence', 'project manager']
}

export const TITLE_KEYWORDS = {
  'Electrical Engineer':          ['electrical engineer', 'electrotechnical engineer', 'power engineer', 'ee'],
  'Electronic Engineer':          ['electronics engineer', 'electronic engineer', 'hardware engineer', 'firmware engineer'],
  'Telecommunications Engineer':  ['telecom engineer', 'telecommunications engineer', 'telco engineer', 'rf engineer', 'transmission engineer'],
  'Network Engineer':             ['network engineer', 'network administrator', 'network analyst', 'systems administrator', 'ip engineer'],
  'Software Engineer':            ['software engineer', 'software developer', 'backend developer', 'backend engineer'],
  'Full Stack Developer':         ['full stack', 'fullstack', 'frontend developer', 'frontend engineer', 'web developer'],
  'Data Analyst':                 ['data analyst', 'data engineer', 'business intelligence', 'bi analyst', 'data scientist'],
  'Project Manager':              ['project manager', 'program manager', 'delivery manager', 'pmo']
}

export const EXPERIENCE_KEYWORDS = {
  junior:     ['junior', 'entry level', 'entry-level', 'graduate', 'fresh graduate', '0-2 years', '1-3 years', 'trainee', 'associate'],
  mid:        ['mid', 'mid-level', 'intermediate', '2-5 years', '3-5 years', '3+ years', 'experienced'],
  senior:     ['senior', 'lead', 'principal', '5+ years', '7+ years', '8+ years', 'expert'],
  management: ['manager', 'head of', 'director', 'vp', 'chief', 'cto', 'cio']
}

export const SUGGESTED_SKILLS = [
  'Electrical Engineering', 'Electronic Engineering', 'Telecommunications',
  'Networking', 'RF Signals', 'Fiber Optics', 'Microwave Engineering',
  'Python', 'React', 'JavaScript', 'TypeScript', 'Node.js',
  'Data Analysis', 'SQL', 'Power BI', 'Tableau',
  'Project Management', 'Agile', 'Scrum',
  'AWS', 'Azure', 'Docker', 'Linux',
  'CCNA', 'CCNP', 'PMP', 'AutoCAD'
]

export const JOB_SOURCES = {
  remotive:  { name: 'Remotive',  color: '#5e5ce6' },
  arbeitnow: { name: 'Arbeitnow', color: '#40c8e0' },
  jobicy:    { name: 'Jobicy',    color: '#30d158' },
  himalayas: { name: 'Himalayas', color: '#0a84ff' },
  mock:      { name: 'Sample',    color: '#636366' }
}

export const PIPELINE_COLUMNS = [
  { id: 'saved',        label: 'Saved',         color: '#636366', emoji: '⭐' },
  { id: 'applied',      label: 'Applied',        color: '#0a84ff', emoji: '📤' },
  { id: 'phone_screen', label: 'Phone Screen',   color: '#ff9f0a', emoji: '📞' },
  { id: 'interview',    label: 'Interview',      color: '#5e5ce6', emoji: '💬' },
  { id: 'offer',        label: 'Offer',          color: '#30d158', emoji: '🎉' },
  { id: 'rejected',     label: 'Rejected',       color: '#ff453a', emoji: '✕'  }
]

export const QUICK_LINKS = [
  { name: 'LinkedIn Jobs',  url: 'https://www.linkedin.com/jobs/search/?keywords=telecommunications+engineer&location=Kenya', icon: 'linkedin' },
  { name: 'Indeed Kenya',   url: 'https://ke.indeed.com/jobs?q=engineer&l=Kenya', icon: 'search' },
  { name: 'Glassdoor',      url: 'https://www.glassdoor.com/Job/kenya-engineer-jobs-SRCH_IL.0,5_IN130.htm', icon: 'search' },
  { name: 'BrighterMonday', url: 'https://www.brightermonday.co.ke/jobs', icon: 'search' },
  { name: 'MyJobMag Kenya', url: 'https://www.myjobmag.co.ke/jobs-in-engineering', icon: 'search' },
  { name: 'Jobs in Kenya',  url: 'https://jobsinkenya.co.ke', icon: 'search' }
]

export const CACHE_TTL = 30 * 60 * 1000  // 30 minutes
export const POLL_INTERVAL = 30 * 60 * 1000
export const JOBS_PER_PAGE = 15
