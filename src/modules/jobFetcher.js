import { storage } from './storage.js'
import { normalizeRemotive, normalizeArbeitnow, normalizeJobicy, normalizeHimalayas, deduplicateJobs } from './jobNormalizer.js'
import { CACHE_TTL } from '../utils/constants.js'

const CACHE_KEY = 'jobs_cache'

const MOCK_JOBS = [
  {
    id: 'mock_1', title: 'Telecommunications Engineer', company: 'Safaricom PLC',
    location: 'Nairobi, Kenya', type: 'onsite',
    description: 'Join Safaricom\'s network operations team to maintain and optimize our 5G/LTE infrastructure across Kenya. You will work on RAN optimization, transmission planning, and network rollout. Requirements: degree in Telecommunications or Electrical Engineering, 1-3 years experience, knowledge of LTE/5G networks, fiber optics, and microwave links.',
    skills: ['Telecommunications', 'Networking', 'RF Signals', 'Fiber Optics'],
    salary: 'KES 80,000–120,000/mo', url: 'https://www.safaricom.co.ke/careers',
    source: 'mock', postedDate: new Date(Date.now() - 1 * 86400000).toISOString(), fetchedAt: new Date().toISOString(), tags: []
  },
  {
    id: 'mock_2', title: 'Network Engineer', company: 'Liquid Intelligent Technologies',
    location: 'Nairobi, Kenya', type: 'onsite',
    description: 'We are seeking a Network Engineer to design and maintain our pan-African IP/MPLS network. Responsibilities include BGP/OSPF routing, VLAN configuration, network monitoring, and troubleshooting. Must have CCNA or equivalent, experience with Cisco/Juniper routers and fiber optic systems.',
    skills: ['Networking', 'Fiber Optics', 'Telecommunications'],
    salary: 'KES 90,000–140,000/mo', url: 'https://www.liquidtelecom.com/careers',
    source: 'mock', postedDate: new Date(Date.now() - 2 * 86400000).toISOString(), fetchedAt: new Date().toISOString(), tags: []
  },
  {
    id: 'mock_3', title: 'Junior Software Engineer (Python)', company: 'Microsoft Kenya',
    location: 'Nairobi, Kenya / Remote', type: 'hybrid',
    description: 'Join Microsoft\'s engineering team to build scalable cloud services. You\'ll work with Python, React, and Azure. We value fresh perspectives — junior engineers with strong fundamentals are welcome. Requirements: Python, React, REST APIs, Git, problem-solving skills.',
    skills: ['Python', 'React', 'Data Analysis'],
    salary: 'USD 30,000–50,000/yr', url: 'https://careers.microsoft.com',
    source: 'mock', postedDate: new Date(Date.now() - 3 * 86400000).toISOString(), fetchedAt: new Date().toISOString(), tags: []
  },
  {
    id: 'mock_4', title: 'RF Engineer', company: 'Ericsson East Africa',
    location: 'Nairobi, Kenya', type: 'onsite',
    description: 'Ericsson is looking for an RF Engineer to support 5G NR and LTE network optimization across East Africa. Responsibilities: coverage analysis, drive testing, parameter tuning, capacity planning, antenna configuration, and reporting. Strong knowledge of RF propagation, microwave links, and SON features required.',
    skills: ['RF Signals', 'Telecommunications', 'Microwave Engineering'],
    salary: 'KES 100,000–160,000/mo', url: 'https://jobs.ericsson.com',
    source: 'mock', postedDate: new Date(Date.now() - 1 * 86400000).toISOString(), fetchedAt: new Date().toISOString(), tags: []
  },
  {
    id: 'mock_5', title: 'Full Stack Developer', company: 'Andela',
    location: 'Remote (Worldwide)', type: 'remote',
    description: 'Andela is hiring full stack developers to work with global tech companies. You\'ll build features using React, Node.js, and Python. Requirements: 1–3 years experience with React and Python, REST API design, SQL databases, Git. Remote-first, great for mid-level developers looking for international exposure.',
    skills: ['React', 'Python', 'Data Analysis'],
    salary: 'USD 40,000–80,000/yr', url: 'https://andela.com/talent',
    source: 'mock', postedDate: new Date(Date.now() - 4 * 86400000).toISOString(), fetchedAt: new Date().toISOString(), tags: []
  },
  {
    id: 'mock_6', title: 'Data Analyst', company: 'KCB Group',
    location: 'Nairobi, Kenya', type: 'onsite',
    description: 'Seeking a Data Analyst to transform raw data into actionable business insights. You will build dashboards in Power BI, write SQL queries, and collaborate with business teams. Requirements: Python or R for data analysis, SQL proficiency, Power BI or Tableau, strong analytical mindset.',
    skills: ['Data Analysis', 'Python'],
    salary: 'KES 60,000–100,000/mo', url: 'https://kcbgroup.com/careers',
    source: 'mock', postedDate: new Date(Date.now() - 5 * 86400000).toISOString(), fetchedAt: new Date().toISOString(), tags: []
  },
  {
    id: 'mock_7', title: 'Electrical & Electronic Engineer', company: 'Kenya Power',
    location: 'Nairobi, Kenya', type: 'onsite',
    description: 'Kenya Power seeks an Electrical & Electronic Engineer to support substation design, maintenance, and commissioning. Responsibilities include power systems analysis, protection relay settings, SCADA configuration, and preventive maintenance of high-voltage equipment. BSc Electrical Engineering required.',
    skills: ['Electrical Engineering', 'Electronic Engineering', 'Project Management'],
    salary: 'KES 70,000–110,000/mo', url: 'https://kplc.co.ke/careers',
    source: 'mock', postedDate: new Date(Date.now() - 6 * 86400000).toISOString(), fetchedAt: new Date().toISOString(), tags: []
  },
  {
    id: 'mock_8', title: 'IP/MPLS Network Engineer', company: 'Airtel Kenya',
    location: 'Nairobi, Kenya', type: 'onsite',
    description: 'Airtel Kenya is hiring an IP/MPLS Network Engineer for our core network team. You will configure and maintain Cisco and Juniper routers, implement BGP/OSPF routing, manage VPN tunnels, and support fiber optic transport links. CCNP or equivalent preferred.',
    skills: ['Networking', 'Telecommunications', 'Fiber Optics'],
    salary: 'KES 85,000–130,000/mo', url: 'https://airtel.africa/careers',
    source: 'mock', postedDate: new Date(Date.now() - 2 * 86400000).toISOString(), fetchedAt: new Date().toISOString(), tags: []
  }
]

async function fetchRemotive() {
  const categories = ['software-dev', 'data', 'engineering']
  const results = []
  for (const cat of categories) {
    try {
      const res = await fetch(`/proxy/remotive/api/remote-jobs?category=${cat}&limit=30`, { signal: AbortSignal.timeout(8000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      results.push(...normalizeRemotive(data.jobs || []))
    } catch { /* skip */ }
  }
  return results
}

async function fetchArbeitnow() {
  try {
    const res = await fetch('/proxy/arbeitnow/api/job-board-api?page=1', { signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return normalizeArbeitnow(data.data || [])
  } catch { return [] }
}

async function fetchJobicy() {
  try {
    const res = await fetch('/proxy/jobicy/api/v2/remote-jobs?count=30&tag=engineering', { signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return normalizeJobicy(data.jobs || [])
  } catch { return [] }
}

async function fetchHimalayas() {
  try {
    const res = await fetch('/proxy/himalayas/jobs/api?limit=30', { signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return normalizeHimalayas(data.jobs || [])
  } catch { return [] }
}

export async function fetchAllJobs(forceRefresh = false) {
  if (!forceRefresh) {
    const cached = storage.getCache(CACHE_KEY)
    if (cached && cached.length) return cached
  }

  const [remotive, arbeitnow, jobicy, himalayas] = await Promise.all([
    fetchRemotive(),
    fetchArbeitnow(),
    fetchJobicy(),
    fetchHimalayas()
  ])

  const allFetched = [...remotive, ...arbeitnow, ...jobicy, ...himalayas]
  const combined = deduplicateJobs([...MOCK_JOBS, ...allFetched])

  storage.setCache(CACHE_KEY, combined, CACHE_TTL)
  return combined
}

export function getCachedJobs() {
  return storage.getCache(CACHE_KEY) || MOCK_JOBS
}

export { MOCK_JOBS }
