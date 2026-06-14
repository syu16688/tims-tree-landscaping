// Real business data for Tim's Tree & Landscaping (local-smb-db #231).
// Name/phone/city/rating/reviews are the business's actual Google data;
// testimonials are lightly trimmed from their real Google reviews.

export const BIZ = {
  name: "Tim's Tree & Landscaping",
  owner: 'Tim',
  phone: '(978) 332-3129',
  phoneHref: 'tel:19783323129',
  city: 'Haverhill',
  state: 'MA',
  address: '30 Old Ferry Rd, Haverhill, MA 01835',
  rating: 5.0,
  reviews: 19,
  areas: [
    'Haverhill',
    'Bradford',
    'Groveland',
    'Methuen',
    'North Andover',
    'Boxford',
    'West Newbury',
  ],
}

export type Service = {
  title: string
  desc: string
  img?: string
  icon: 'mower' | 'flower' | 'sprout' | 'leaf' | 'lamp' | 'tree'
}

export const SERVICES: Service[] = [
  {
    title: 'Lawn Care & Mowing',
    desc: 'Weekly and bi-weekly mowing, edging, and trimming that keeps your lawn sharp all season.',
    img: 'mowing',
    icon: 'mower',
  },
  {
    title: 'Landscape Design & Garden Beds',
    desc: 'Planting, mulching, and clean-lined beds that make the whole yard look cared for.',
    img: 'design',
    icon: 'flower',
  },
  {
    title: 'Sod & New Lawns',
    desc: 'Fresh sod and seeding to turn a tired or patchy yard into thick green grass.',
    img: 'sod',
    icon: 'sprout',
  },
  {
    title: 'Spring & Fall Cleanups',
    desc: 'Leaf removal, bed cleanup, and seasonal prep so your property is ready year-round.',
    img: 'cleanup',
    icon: 'leaf',
  },
  {
    title: 'Landscape Lighting',
    desc: 'Low-voltage lighting that shows off the yard and adds safety after dark.',
    icon: 'lamp',
  },
  {
    title: 'Tree & Shrub Service',
    desc: 'Trimming, shaping, and removals handled cleanly and hauled away.',
    icon: 'tree',
  },
]

export const GALLERY = [
  { img: 'design', label: 'Front-yard beds & retaining wall' },
  { img: 'stripes', label: 'Freshly cut & striped lawn' },
  { img: 'hero', label: 'Detail trimming & edging' },
  { img: 'sod', label: 'New sod installation' },
  { img: 'mowing', label: 'Weekly mowing service' },
  { img: 'cleanup', label: 'Seasonal yard cleanup' },
]

export type Testimonial = { quote: string; name: string }

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Tim is one of the best around. A professional and honest person. He shows up ready and never stops until the job is done.',
    name: 'Google review',
  },
  {
    quote:
      "I couldn't be happier with Tim! He responded right away and was great with scheduling. Very reasonable price, and friendly.",
    name: 'Google review',
  },
  {
    quote:
      'I hired Tim for a spring cleanup and he did a great job. His crew was professional and really thorough with the work.',
    name: 'Google review',
  },
]
