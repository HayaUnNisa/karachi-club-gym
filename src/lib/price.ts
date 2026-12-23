import { contact, type Plan } from '../data/site'

/** Prices only show once the club confirms them (contact.showPrices in site.ts). */
export const showPrices = contact.showPrices
export const priceText = (p: Plan) => (showPrices ? `PKR ${p.price.toLocaleString('en-US')} / month` : 'Ask on WhatsApp')
export const samplePlansNote = 'Plans shown are a sample. Message us on WhatsApp for current prices and packages.'
