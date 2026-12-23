import { images } from './images'

/** Business details — edit here, used everywhere on the site. */
export const contact = {
  name: 'Karachi Club GYM',
  city: 'Nazimabad, Karachi',
  /** Leave empty until the club has a real email address; email links hide automatically. */
  email: '',
  /** false = show "Ask on WhatsApp" instead of prices (set true once real prices are confirmed). */
  showPrices: false,
  phone: '+92 311 2447707',
  /** Google Maps listing, used for the Directions buttons. */
  mapsUrl: 'https://maps.app.goo.gl/km5BsxGyf17VMD8p9',
  /** WhatsApp number in international format, digits only. Join & contact forms send here. */
  whatsapp: '923112447707',
  hours: [
    { days: 'Mon – Sat', time: '6:30 AM – 1:00 AM' },
    { days: 'Sunday', time: '5:00 PM – 10:00 PM' },
  ],
  /** Paste a Google Maps embed URL to show the live map on the Contact page. */
  mapEmbedUrl: '',
  /** Paste a YouTube embed URL (https://www.youtube.com/embed/ID) for the "Watch Video" button. */
  tourVideoUrl: '',
  /** Paste real profile links here; empty ones are hidden. */
  socials: {
    instagram: '',
    facebook: '',
    youtube: '',
    tiktok: '',
  },
  /** Google rating shown on the site (check it matches the listing). */
  googleRating: 4.9,
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Membership', to: '/membership' },
  { label: 'Trainers', to: '/trainers' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

export const stats = [
  { value: 4.9, decimals: 1, suffix: '', label: 'Rating on Google', icon: 'star' },
  { value: 7, decimals: 0, suffix: '', label: 'Days a week', icon: 'calendar' },
] as const

export type Facility = { slug: string; title: string; short: string; long: string; image: string; icon: string }
export const facilities: Facility[] = [
  { slug: 'strength', title: 'Strength Area', short: 'Free weights & modern machines', long: 'Full plate and dumbbell range, Smith machine, plate-loaded and selectorised machines on a polished, well-lit floor.', image: images.facilityStrength, icon: 'dumbbell' },
  { slug: 'cardio', title: 'Cardio Zone', short: 'Warm up and build your engine', long: 'Cardio machines for warm-ups, fat loss and conditioning, alongside the main training floor.', image: images.facilityCardio, icon: 'activity' },
  { slug: 'functional', title: 'Functional Area', short: 'HIIT, CrossFit style training', long: 'Turf lane with battle ropes, a heavy bag and open floor for conditioning work, lit up in blue and warm LED.', image: images.facilityFunctional, icon: 'flame' },
  { slug: 'locker', title: 'Locker & Shower', short: 'Clean, secure facilities', long: 'Lockers to keep your things safe while you train, in a clean and well-kept space.', image: images.facilityLocker, icon: 'shower' },
]

export type Trainer = { name: string; role: string; image: string; bio: string; specialties?: string[]; experience?: string }
/** Names from the club's Google reviews. Add specialties/experience once the club confirms them. */
export const trainers: Trainer[] = [
  { name: 'Kashif', role: 'Owner', image: images.trainerKashif, bio: 'Kashif runs Karachi Club. Ask for him at the front desk or message on WhatsApp about memberships and training.' },
  { name: 'Shani', role: 'Trainer', image: images.trainerShani, bio: 'Shani is on the training floor to help members with technique and their workout plans.' },
]

export type Plan = { id: string; name: string; price: number; popular?: boolean; features: string[]; blurb: string }
export const plans: Plan[] = [
  { id: 'basic', name: 'Basic', price: 4500, blurb: 'Train on your own schedule.', features: ['Gym access (off-peak)', 'Cardio equipment', 'Locker facility', 'Community events'] },
  { id: 'pro', name: 'Pro', price: 7000, popular: true, blurb: 'Full access plus coaching.', features: ['Full gym access', 'Group fitness classes', '1 personal training session', 'Nutrition guidance', 'Locker & shower facilities'] },
  { id: 'elite', name: 'Elite', price: 12000, blurb: 'The complete Karachi Club experience.', features: ['Full gym access', 'Unlimited group classes', '4 personal training sessions', 'Advanced coaching', 'Priority access', 'Locker, shower & towel service'] },
]

/** Rows for the comparison table on the Membership page. */
export const planComparison: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: 'Gym access', values: ['Off-peak', 'Full', 'Full'] },
  { label: 'Cardio equipment', values: [true, true, true] },
  { label: 'Group fitness classes', values: [false, true, 'Unlimited'] },
  { label: 'Personal training sessions / month', values: ['—', '1', '4'] },
  { label: 'Nutrition guidance', values: [false, true, true] },
  { label: 'Advanced coaching', values: [false, false, true] },
  { label: 'Priority access', values: [false, false, true] },
  { label: 'Locker', values: [true, true, true] },
  { label: 'Shower & towel service', values: [false, 'Shower', 'Shower + towel'] },
  { label: 'Community events', values: [true, true, true] },
]


export type GalleryItem = { src: string; alt: string; category: 'Facilities' | 'Training' | 'Equipment'; wide?: boolean }
export const gallery: GalleryItem[] = [
  { src: images.realFloor, alt: 'The Karachi Club training floor under blue LED lights', category: 'Facilities', wide: true },
  { src: images.realCorridor, alt: 'Turf lane with battle ropes and a heavy bag', category: 'Training' },
  { src: images.realPlates, alt: 'Weight plate rack and Olympic bars', category: 'Equipment' },
  { src: images.realStairs, alt: 'Welcome to Karachi Club neon sign on the stairs', category: 'Facilities' },
  { src: images.realNeon, alt: 'Neon-lit hall with polished floors', category: 'Facilities' },
  { src: images.gallery[0], alt: 'Strength equipment', category: 'Equipment', wide: true },
  { src: images.gallery[1], alt: 'Dumbbell rack close-up', category: 'Equipment' },
  { src: images.gallery[2], alt: 'Group class in session', category: 'Training' },
  { src: images.ctaPullup, alt: 'Member doing pull-ups', category: 'Training', wide: true },
  { src: images.gallery[3], alt: 'Reception and entrance', category: 'Facilities' },
]


export const faqs = [
  { q: 'How much is a membership?', a: 'Message us on WhatsApp or visit the front desk for current prices and packages.' },
  { q: 'What are your timings?', a: 'Monday to Saturday 6:30 AM – 1:00 AM, and Sunday 5:00 PM – 10:00 PM.' },
  { q: 'Can I visit before joining?', a: 'Yes. Drop by during opening hours or message us on WhatsApp and we’ll show you around.' },
  { q: 'Where are you?', a: 'Nazimabad, Karachi. Tap “Get directions” on the Contact page to open us in Google Maps.' },
]

export const values = [
  { title: 'Discipline', text: 'Progress comes from showing up. We build routines that last beyond January.' },
  { title: 'Community', text: 'Beginners and athletes train side by side and push each other forward.' },
  { title: 'Expert coaching', text: 'Trainers on the floor who check your form and help you stick to your plan.' },
  { title: 'Clean, modern space', text: 'Premium equipment, cleaned throughout the day, with room to train properly.' },
]
