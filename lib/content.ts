type SocialLink = {
  label: string
  url: string
}

type BioTextSegment = {
  type: 'text'
  value: string
}

type BioLinkSegment = {
  type: 'link'
  label: string
  url: string
}

export type BioSegment = BioTextSegment | BioLinkSegment
export type BioParagraph = BioSegment[]

type SiteSchema = {
  jobTitle: string
  worksFor: string
  alumniOf: string[]
  addressLocality: string
  addressCountry: string
}

type SiteContent = {
  name: string
  twitterHandle: string
  location: string
  description: string
  currentRole: string
  bioParagraphs: BioParagraph[]
  bio: string[]
  interests: string[]
  social: SocialLink[]
  schema: SiteSchema
  url: string
}

function getBioSegmentText(segment: BioSegment): string {
  if (segment.type === 'link') {
    return segment.label
  }

  return segment.value
}

function getBioParagraphText(paragraph: BioParagraph): string {
  return paragraph.map(getBioSegmentText).join('')
}

const social: SocialLink[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/filippoteodoro/' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/filippoteodoro/' },
  { label: 'X', url: 'https://x.com/FilippoTeodoro' },
  { label: 'Facebook', url: 'https://www.facebook.com/teodorofilippo' },
  { label: 'GitHub', url: 'https://github.com/filippoteodoro' },
  { label: 'Stripe', url: 'https://stripe.com/@fildoro' },
]

const bioParagraphs: BioParagraph[] = [
  [
    { type: 'text', value: 'Hello! I\'m Filippo. I am in the Growth team at ' },
    { type: 'link', label: 'Legora', url: 'https://legora.com/' },
    { type: 'text', value: ' in Milan.' },
  ],
  [
    { type: 'text', value: 'On the side I love to build things online and I run my own mini hedge fund. I learned the corporate craft at ' },
    { type: 'link', label: 'Sky', url: 'https://www.sky.it/' },
    { type: 'text', value: ', ' },
    { type: 'link', label: 'McKinsey', url: 'https://www.mckinsey.com/it/our-work/private-equity' },
    { type: 'text', value: ' and ' },
    { type: 'link', label: 'Bain', url: 'https://www.bain.com/industry-expertise/private-equity/' },
    { type: 'text', value: ', in the strategy and private equity teams. There I learned what high standards mean, but also that slides and spreadsheets would only take me so far. Before that, I worked at ' },
    { type: 'link', label: 'Amazon', url: 'https://www.amazon.jobs/en/location/luxembourg-city-luxembourg' },
    { type: 'text', value: ', at a machine learning ' },
    { type: 'link', label: 'hedge fund', url: 'https://www.euklid.uk.com/' },
    { type: 'text', value: ' in London and at several startups.' },
  ],
  [
    { type: 'text', value: 'I grew up in a simple family in a small town near Rome called Viterbo and used the internet to make it feel much bigger by launching ventures, learning about the world and playing video games. At the first opportunity I had, I flew as far from home as I could: I spent my first year of university in Buenos Aires, where I built my confidence and realised that, if I was willing to give it a chance, the world could always teach me something I didn\'t know about myself. Later I studied in Barcelona, Singapore <3 and Paris.' },
  ],
  [
    { type: 'text', value: 'I am curious about cultures, nature, sports, health, tech, finance, design, geopolitics, startups, music, fashion...' },
  ],
]

export const content: SiteContent = {
  name: 'Filippo Teodoro',
  twitterHandle: '@FilippoTeodoro',
  location: 'Milan, Italy',
  description: 'Growth at Legora. Builder. Curious about everything.',
  currentRole: 'Engagement Manager at Legora, Milan',
  bioParagraphs,
  bio: bioParagraphs.map(getBioParagraphText),
  interests: ['cultures', 'nature', 'sports', 'health', 'tech', 'finance', 'design', 'geopolitics', 'startups', 'music', 'fashion'],
  social,
  schema: {
    jobTitle: 'Engagement Manager',
    worksFor: 'Legora',
    alumniOf: ['University of Bologna', 'ESSEC Business School'],
    addressLocality: 'Milan',
    addressCountry: 'IT',
  },
  url: 'https://filippoteodoro.com',
}
