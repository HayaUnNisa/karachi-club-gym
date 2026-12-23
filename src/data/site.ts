import { images } from './images'

/** Business details — edit here, used everywhere on the site. */
export const contact = {
  name: 'Karachi Club GYM',
  city: 'Nazimabad, Karachi',
  email: 'info@karachiclubgym.com',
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
  socials: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
    tiktok: 'https://tiktok.com/',
  },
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
  { slug: 'cardio', title: 'Cardio Zone', short: 'Treadmills, bikes, rowers and more', long: 'Rows of treadmills, bikes, rowers and stair climbers, each with its own screen.', image: images.facilityCardio, icon: 'activity' },
  { slug: 'functional', title: 'Functional Area', short: 'HIIT, CrossFit style training', long: 'Turf lane with battle ropes, a heavy bag and open floor for conditioning work, lit up in blue and warm LED.', image: images.facilityFunctional, icon: 'flame' },
  { slug: 'locker', title: 'Locker & Shower', short: 'Clean, secure facilities', long: 'Digital-lock lockers, private showers and a grooming area, cleaned throughout the day.', image: images.facilityLocker, icon: 'shower' },
  { slug: 'combat', title: 'Combat Zone', short: 'Bags, pads and conditioning', long: 'Heavy bags and open floor space for boxing and kickboxing sessions.', image: images.facilityBoxing, icon: 'swords' },
  { slug: 'recovery', title: 'Recovery Room', short: 'Stretch, roll and reset', long: 'Mats, foam rollers and mobility tools to recover between sessions.', image: images.facilityRecovery, icon: 'waves' },
]

export type Trainer = { name: string; role: string; image: string; bio: string; specialties: string[]; experience: string }
export const trainers: Trainer[] = [
  { name: 'Omar Khalid', role: 'Strength & Conditioning', image: images.trainerOmar, experience: '9 years', bio: 'Builds strength programmes around compound lifts, sound technique and steady progression.', specialties: ['Powerlifting', 'Athletic performance', 'Injury prevention'] },
  { name: 'Sara Ahmed', role: 'Functional Training', image: images.trainerSara, experience: '7 years', bio: 'Runs the functional and HIIT sessions and designs programmes that build real-life strength and fitness.', specialties: ['HIIT', 'Mobility', 'Conditioning'] },
  { name: 'Ali Raza', role: 'Bodybuilding & Hypertrophy', image: images.trainerAli, experience: '11 years', bio: 'Competitive physique coach focused on muscle growth, nutrition guidance and contest prep.', specialties: ['Hypertrophy', 'Nutrition guidance', 'Contest prep'] },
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

export const testimonials = [
  { name: 'Ahmed R.', rating: 5, text: 'Amazing gym with great equipment and supportive trainers. The environment is motivating and the results speak for themselves. Highly recommended!' },
  { name: 'Hamza M.', rating: 5, text: 'The best fitness environment in Karachi. The lighting and vibe make you want to train, and I’ve seen real results since joining.' },
  { name: 'Faisal A.', rating: 5, text: 'Clean, never too crowded late at night, and the coaches actually check your form. Worth every rupee.' },
  { name: 'Usman K.', rating: 5, text: 'Started with zero experience. Six months later I’m deadlifting my bodyweight. The trainers made it feel easy to begin.' },
  { name: 'Bilal S.', rating: 5, text: 'Open till 1 AM, so it fits perfectly around work, and the turf functional lane is the best I’ve trained in.' },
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

/** Weekly class timetable shown on the Facilities page. */
export const schedule: Record<string, { time: string; name: string; coach: string; zone: string }[]> = {
  Mon: [
    { time: '7:00 AM', name: 'Morning Metcon', coach: 'Sara Ahmed', zone: 'Functional Area' },
    { time: '8:00 PM', name: 'Powerlifting Club', coach: 'Omar Khalid', zone: 'Strength Area' },
  ],
  Tue: [
    { time: '7:00 AM', name: 'Morning HIIT', coach: 'Sara Ahmed', zone: 'Functional Area' },
    { time: '9:00 PM', name: 'Hypertrophy Lab', coach: 'Ali Raza', zone: 'Strength Area' },
  ],
  Wed: [
    { time: '6:30 PM', name: 'Circuit Burn', coach: 'Sara Ahmed', zone: 'Functional Area' },
    { time: '8:00 PM', name: 'Strength Foundations', coach: 'Omar Khalid', zone: 'Strength Area' },
  ],
  Thu: [
    { time: '7:00 PM', name: 'Team WOD', coach: 'Sara Ahmed', zone: 'Functional Area' },
    { time: '9:30 PM', name: 'Posing & Physique', coach: 'Ali Raza', zone: 'Strength Area' },
  ],
  Fri: [
    { time: '7:00 AM', name: 'Mobility Flow', coach: 'Sara Ahmed', zone: 'Recovery Room' },
    { time: '9:00 PM', name: 'Hypertrophy Lab', coach: 'Ali Raza', zone: 'Strength Area' },
  ],
  Sat: [
    { time: '7:00 AM', name: 'Morning HIIT', coach: 'Sara Ahmed', zone: 'Functional Area' },
    { time: '6:00 PM', name: 'Strength Foundations', coach: 'Omar Khalid', zone: 'Strength Area' },
    { time: '9:00 PM', name: 'Boxing Conditioning', coach: 'Omar Khalid', zone: 'Combat Zone' },
  ],
  Sun: [
    { time: '6:00 PM', name: 'Open Gym Social', coach: 'All coaches', zone: 'Whole gym' },
  ],
}

export const faqs = [
  { q: 'Is there a joining fee?', a: 'No. You only pay the monthly price of the plan you choose.' },
  { q: 'Can I switch plans later?', a: 'Yes. Upgrade or downgrade at reception and the change applies from your next billing month.' },
  { q: 'Can I try the gym before joining?', a: 'Book a free tour and trial session through the Contact page or WhatsApp and we’ll arrange a time.' },
  { q: 'What does “off-peak” mean on the Basic plan?', a: 'Basic members can train any time outside the busiest evening hours. Reception can confirm the current off-peak window.' },
]

export const values = [
  { title: 'Discipline', text: 'Progress comes from showing up. We build routines that last beyond January.' },
  { title: 'Community', text: 'Beginners and athletes train side by side and push each other forward.' },
  { title: 'Expert coaching', text: 'Certified trainers who check your form, track your progress and adjust your plan.' },
  { title: 'Clean, modern space', text: 'Premium equipment, cleaned throughout the day, with room to train properly.' },
]
