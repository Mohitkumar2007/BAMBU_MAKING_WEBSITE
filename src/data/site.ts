// Centralised content for the BAMBU MAKING website.
// Edit these values to update copy across the whole site.

export const BRAND = {
  name: 'BAMBU',
  fullName: 'BAMBU MAKING',
  tagline: 'Built by nature. Crafted by hand.',
  location: 'Varthur, Bangalore',
  phone: '+91 98765 43210',
  email: 'hello@bambumaking.in',
  architect: 'Ar. Anil Kumar',
  established: 2009,
}

export type Structure = {
  id: string
  name: string
  blurb: string
  description: string
  image: string
  span: string
  starting: string
  features: string[]
}

// Curated reference imagery (Unsplash – royalty free). Falls back gracefully.
export const STRUCTURES: Structure[] = [
  {
    id: 'cottage',
    name: 'Bamboo Cottage',
    blurb: 'Cosy single-floor retreats',
    description:
      'Our signature compact homes — perfect as a reception, homestay or weekend escape. The 15×15 reception cottage in our portfolio is a fan favourite.',
    image:
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80',
    span: '15 × 15 ft and up',
    starting: '₹4.5L',
    features: ['Bamboo board walls', 'UPVC roofing tiles', 'Attached toilet', 'Verandah option'],
  },
  {
    id: 'duplex',
    name: 'Duplex House',
    blurb: 'Two storeys of warm living',
    description:
      'Spacious two-level homes that pair a bamboo-board structure with a pinewood interior finish — generous, modern and quick to raise.',
    image:
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80',
    span: '2 floors · 1200+ sq ft',
    starting: '₹14L',
    features: ['Twin-level layout', 'Pinewood staircase', 'Balcony deck', '3–4 bedrooms'],
  },
  {
    id: 'treehouse',
    name: 'Tree House',
    blurb: 'Live among the canopy',
    description:
      'Elevated escapes nestled into mature trees, engineered for safety and built to sway gently with the wind — resorts and private gardens love these.',
    image:
      'https://images.unsplash.com/photo-1520637736862-4d197d17c50a?auto=format&fit=crop&w=1200&q=80',
    span: 'Custom · 8–14 ft height',
    starting: '₹6L',
    features: ['Engineered tree mounts', 'Rope & timber access', 'Panoramic deck', 'Eco lighting'],
  },
  {
    id: 'elevated',
    name: 'Elevated House',
    blurb: 'Raised on bamboo stilts',
    description:
      'Stilt homes that stay dry through monsoon and flood — ideal for lakeside, backwater and sloping plots, with storage or parking tucked underneath.',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    span: '4–10 ft stilts',
    starting: '₹9L',
    features: ['Flood-safe stilts', 'Under-deck parking', 'Cross ventilation', 'Lake-view porch'],
  },
  {
    id: 'a-shape',
    name: 'A-Shape Duplex',
    blurb: 'Iconic triangular silhouette',
    description:
      'Striking A-frame duplexes with soaring ceilings and a sleeping loft — a head-turning shape that performs beautifully in rain and heat alike.',
    image:
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=80',
    span: '2 floors · A-frame',
    starting: '₹12L',
    features: ['Cathedral ceiling', 'Mezzanine loft', 'Full-height glazing', 'Steep weather roof'],
  },
]

export const MATERIALS = [
  {
    name: 'Bamboo Board',
    tag: 'The structural backbone',
    description:
      'Engineered bamboo board is stronger than many hardwoods by weight, naturally pest-resistant and fully renewable. It forms the walls and frame of every BAMBU build.',
    stats: [
      { label: 'Tensile strength', value: 'Higher than mild steel*' },
      { label: 'Renewability', value: 'Harvest in 3–5 yrs' },
      { label: 'Carbon', value: 'Carbon-negative' },
    ],
  },
  {
    name: 'Pinewood',
    tag: 'The warm finish',
    description:
      'Kiln-seasoned pinewood gives interiors their soft golden glow. Light, easy to work and beautifully grained, we use it for floors, ceilings, stairs and joinery.',
    stats: [
      { label: 'Finish', value: 'Natural golden grain' },
      { label: 'Weight', value: 'Light & workable' },
      { label: 'Treatment', value: 'Kiln-seasoned' },
    ],
  },
]

export const FEATURES = [
  {
    title: 'Easy to Build',
    text: 'Curved knife, nails and hammer are all it takes. Our panels cut and assemble fast, so structures rise in weeks, not months.',
    icon: 'Hammer',
  },
  {
    title: 'Lightweight',
    text: 'Roofing sheets weigh as little as 3.5 kg/m². Easy to carry, easy to mount — and gentle on foundations.',
    icon: 'Feather',
  },
  {
    title: 'Water Tightness',
    text: 'Our roofing is engineered to conform and adapt to every climate, keeping interiors bone-dry through the heaviest monsoon.',
    icon: 'CloudRain',
  },
  {
    title: 'Durable',
    text: 'A special bitumen-soaked organic fibre and resin mix means our materials weather years of sun and rain without fading.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Eco-Friendly',
    text: 'Bamboo regrows in a few short years and locks away carbon as it does. Every home you raise gives back to the planet.',
    icon: 'Leaf',
  },
  {
    title: 'Hand-Crafted',
    text: 'Every joint is fitted by craftspeople who have built with bamboo for a generation. No two BAMBU homes are quite alike.',
    icon: 'Hand',
  },
]

export const PROCESS = [
  {
    step: '01',
    title: 'Consult & Design',
    text: 'We visit your plot, understand how you want to live, and our architect drafts a plan — just like the 15×15 reception we sketched for B-2.',
  },
  {
    step: '02',
    title: 'Source Material',
    text: 'We hand-pick bamboo board and kiln-seasoned pinewood, then treat every piece against pests and moisture before it reaches site.',
  },
  {
    step: '03',
    title: 'Craft & Raise',
    text: 'Our team frames, panels and roofs your structure on site. Lightweight materials mean most builds are weather-tight within weeks.',
  },
  {
    step: '04',
    title: 'Finish & Handover',
    text: 'Pinewood interiors, fittings and a final weather-seal. We walk you through your new space and hand over the keys.',
  },
]

export const STATS = [
  { value: '150+', label: 'Structures built' },
  { value: '15', label: 'Years of craft' },
  { value: '100%', label: 'Renewable materials' },
  { value: '4 wk', label: 'Typical build time' },
]

export const TESTIMONIALS = [
  {
    quote:
      'BAMBU raised our lakeside elevated house in under a month. Three monsoons on, it has not let a single drop in. Craftsmanship you can feel.',
    name: 'Ramesh & Lakshmi',
    role: 'Elevated House · Sarjapur',
  },
  {
    quote:
      'The A-shape duplex is the talk of our resort. Guests ask about it constantly — and the bamboo keeps it cool even in peak summer.',
    name: 'Anita Reddy',
    role: 'Resort Owner · Coorg',
  },
  {
    quote:
      'They built a tree house for our kids that the whole family lives in. Beautiful pinewood interiors, and rock solid. Worth every rupee.',
    name: 'Joseph Mathew',
    role: 'Tree House · Whitefield',
  },
]
