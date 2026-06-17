/**
 * Site-wide content data.
 * When Sanity CMS is connected, these become the fallback / seed values.
 * Replace [PLACEHOLDER] items with real content from Todd.
 */
import type { Project, Testimonial, ClientLogo, Service } from '@/types'

export const SITE_CONFIG = {
  name: 'Robertson Pro Media',
  tagline: 'We turn brand truth into campaigns that matter.',
  subTagline: 'Brand films and fundraising campaigns rooted in twenty years of broadcast journalism.',
  url: 'https://robertsonpromedia.com',
  phone: '(479) 530-9009',
  email: 'todd@robertsonpromedia.com',
  address: {
    street: '1732 N Garland Ave',
    city: 'Fayetteville',
    state: 'AR',
    zip: '72703',
    full: '1732 N Garland Ave, Fayetteville, AR 72703',
  },
  social: {
    facebook: 'https://www.facebook.com/RobertsonProMedia',
    linkedin: 'https://www.linkedin.com/in/todd-robertson-3379586',
    instagram: 'https://www.instagram.com/rpmvideo/',
    vimeo: 'https://vimeo.com/user10443270',
  },
  // Hero reel — replace with self-hosted MP4/WebM after launch for best performance
  heroVideoUrl:
    'https://www.robertsonpromedia.com/wp-content/uploads/2025/11/Rpm-2025-Reel-No-Music-1.m4v',
  // Poster frame (static image shown before video loads + on mobile)
  // REPLACE: export a single cinematic frame from the reel and upload to /public/hero-poster.jpg
  heroPosterUrl: '/hero-poster.jpg',
}

// ─── Client Logos ────────────────────────────────────────────────────────────
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Walmart',            logoUrl: '/logos/walmart.svg',        logoAlt: 'Walmart logo' },
  { name: "Sam's Club",         logoUrl: '/logos/sams-club.svg',      logoAlt: "Sam's Club logo" },
  { name: 'Tyson Foods',        logoUrl: '/logos/tyson.svg',          logoAlt: 'Tyson Foods logo' },
  { name: 'J.B. Hunt',          logoUrl: '/logos/jb-hunt.svg',        logoAlt: 'J.B. Hunt logo' },
  { name: 'General Mills',      logoUrl: '/logos/general-mills.svg',  logoAlt: 'General Mills logo' },
  { name: 'Johnson & Johnson',  logoUrl: '/logos/johnson-johnson.svg',logoAlt: 'Johnson & Johnson logo' },
  { name: 'Reckitt',            logoUrl: '/logos/reckitt.svg',        logoAlt: 'Reckitt logo' },
  { name: 'University of Arkansas', logoUrl: '/logos/u-of-a.svg',    logoAlt: 'University of Arkansas logo' },
]

// ─── Services ────────────────────────────────────────────────────────────────
export const SERVICES: Service[] = [
  {
    slug: 'brand-films',
    title: 'Brand & Corporate Films',
    tagline: 'Tell the story only your organization can tell.',
    description:
      'For corporations, Walmart suppliers, regional employers, and institutional brands that need more than a product video — they need a narrative. We develop and produce brand films that communicate your culture, your values, and your market position to the audiences that matter most.',
    outcomes: [
      'Supplier and vendor story films for the Walmart ecosystem',
      'Annual report and investor narrative films',
      'Culture and recruitment brand films',
      'Product launch and campaign launch films',
      'Internal communications and leadership messaging',
    ],
    clientNames: ['Walmart', "Sam's Club", 'Tyson Foods', 'J.B. Hunt', 'General Mills', 'Reckitt'],
    vimeoId: '', // Add Vimeo video ID for this service
  },
  {
    slug: 'fundraising-campaigns',
    title: 'Fundraising & Cause Campaigns',
    tagline: 'Stories that move donors to act.',
    description:
      'For nonprofits, foundations, and mission-driven organizations that need a campaign video to drive donations, gala fundraising, or awareness. We approach every cause project the way a documentary journalist would — listening first, then finding the story within your mission that an audience cannot ignore.',
    outcomes: [
      'Gala and event fundraising films',
      'Donor stewardship and impact reports',
      'Campaign launch videos',
      'Public service announcements',
      'Testimonial and beneficiary story films',
    ],
    clientNames: ['University of Arkansas', 'Boys & Girls Club'], // Add real nonprofit clients
    vimeoId: '',
  },
  {
    slug: 'documentary-awareness',
    title: 'Documentary & Awareness',
    tagline: 'Films that change how people see an issue.',
    description:
      'For organizations that need to shift perception, build a movement, or document something that matters. Our broadcast journalism foundation means we know how to structure a multi-chapter story, how to interview effectively, and how to find the emotional truth in complex subjects.',
    outcomes: [
      'Issue-driven awareness films',
      'Community and institutional profiles',
      'Multi-episode documentary series',
      'Heritage and legacy films',
      'Conference and event documentary coverage',
    ],
    clientNames: [], // Add clients
    vimeoId: '',
  },
]

// ─── Featured Projects (Homepage) ────────────────────────────────────────────
// REPLACE: Add real case study data from Todd's three best projects.
export const FEATURED_PROJECTS: Project[] = [
  {
    _id: '1',
    slug: 'placeholder-brand-film',
    title: 'Brand Film — [Client Name]',
    client: '[Client Name]',
    category: 'brand-film',
    thumbnail: '/projects/placeholder-1.jpg',
    posterAlt: '[Client Name] brand film thumbnail',
    shortDescription: '[One sentence describing the outcome of this project.]',
    challenge:
      '[Describe what the client needed to accomplish and why it was challenging.]',
    approach:
      '[2–3 sentences on the creative and strategic decisions you made — the thinking, not the production process.]',
    result:
      '[Quantified outcome: "The film was viewed by X people and resulted in Y." Or a client quote if no metric is available.]',
    vimeoId: '',
    featured: true,
    publishedAt: '2025-01-01',
  },
  {
    _id: '2',
    slug: 'placeholder-fundraising',
    title: 'Fundraising Campaign — [Nonprofit Name]',
    client: '[Nonprofit Name]',
    category: 'fundraising-campaign',
    thumbnail: '/projects/placeholder-2.jpg',
    posterAlt: '[Nonprofit Name] fundraising campaign thumbnail',
    shortDescription: '[One sentence outcome.]',
    challenge: '[The challenge.]',
    approach: '[The approach.]',
    result: '[The result — ideally with a dollar amount raised or metric.]',
    vimeoId: '',
    featured: true,
    publishedAt: '2024-06-01',
  },
  {
    _id: '3',
    slug: 'placeholder-documentary',
    title: 'Documentary — [Subject]',
    client: '[Organization Name]',
    category: 'documentary',
    thumbnail: '/projects/placeholder-3.jpg',
    posterAlt: '[Subject] documentary thumbnail',
    shortDescription: '[One sentence outcome.]',
    challenge: '[The challenge.]',
    approach: '[The approach.]',
    result: '[The result.]',
    vimeoId: '',
    featured: true,
    publishedAt: '2024-03-01',
  },
]

// ─── Testimonials ────────────────────────────────────────────────────────────
// REPLACE: Add real testimonials — name, exact title, company name.
export const TESTIMONIALS: Testimonial[] = [
  {
    _id: 't1',
    quote:
      '[PLACEHOLDER — Add a real testimonial here. Ask your best client for a quote that speaks to the strategic value RPM brought, not just the production quality.]',
    name: '[Client Name]',
    title: '[Title, e.g. VP of Marketing]',
    company: '[Company Name]',
  },
  {
    _id: 't2',
    quote:
      '[PLACEHOLDER — A second testimonial, ideally from a nonprofit or cause-campaign client.]',
    name: '[Client Name]',
    title: '[Title, e.g. Executive Director]',
    company: '[Organization Name]',
  },
]

// ─── About / Founder ─────────────────────────────────────────────────────────
export const ABOUT = {
  founderName: 'Todd Robertson',
  founderTitle: 'Founder & Director',
  founderPhotoUrl: '/todd-robertson.jpg', // Replace with real photo file
  founderPhotoAlt: 'Todd Robertson, Founder of Robertson Pro Media',
  pullQuote:
    'Twenty years of broadcast journalism taught me one thing: the best stories are already there. My job is to find them.',
  bio: [
    'Robertson Pro Media was founded in 2011 by Todd Robertson, a former broadcast journalist who began his career at the University of Missouri — one of the top journalism programs in the country.',
    'That background changes everything about how we approach a project. We do not arrive on set with a script. We listen first. We find the story that actually moves people, then build the production around it.',
    'The result is work that performs — fundraising campaigns that raise money, brand films that earn attention, documentaries that change minds. Clients including Walmart, Tyson Foods, J.B. Hunt, and the University of Arkansas trust us because we treat their story with the same rigor a journalist brings to the news.',
  ],
  yearsExperience: 20,
  awards: [
    // REPLACE: Add real award names and years once compiled
    // { name: 'Telly Award', count: 3, year: 2024 },
  ],
}
