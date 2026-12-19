export const SHOP = {
  enabled: true,
  name: 'GigLedgerLoop',
} as const

export type ShopProductKey = 'delivery' | 'invoice' | 'organizer' | 'budget'

export interface ShopProduct {
  slug: string
  title: string
  blurb: string
  cta: string
}

/** Cards link to /go/<slug> (redirects live in next.config.ts), so a destination changes in one place. */
export const SHOP_PRODUCTS: Record<ShopProductKey, ShopProduct> = {
  delivery: {
    slug: 'delivery-tracker',
    title: 'Delivery Driver Income Tracker',
    blurb: 'A Google Sheets + Excel tracker for delivery drivers: log shifts, miles and payouts, compare your apps, and plan how much to set aside for taxes.',
    cta: 'See the tracker on Etsy',
  },
  invoice: {
    slug: 'invoice-tracker',
    title: 'Freelancer Invoice Tracker & Quarterly Tax Planner',
    blurb: 'A spreadsheet to track who owes you, what is overdue, and what to set aside each quarter.',
    cta: 'See the planner on Etsy',
  },
  organizer: {
    slug: 'tax-organizer',
    title: 'Tax Organizer Spreadsheet 2027',
    blurb: 'A document checklist, receipts log and deadline tracker so nothing is missing on filing day.',
    cta: 'See the organizer on Etsy',
  },
  budget: {
    slug: 'budget',
    title: 'Irregular Income Budget Spreadsheet',
    blurb: 'Turn uneven payouts into a steadier weekly pay, with a tax set-aside built in.',
    cta: 'See the budget on Etsy',
  },
}
