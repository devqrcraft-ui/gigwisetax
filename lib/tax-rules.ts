/**
 * ЄДИНЕ ДЖЕРЕЛО ПОДАТКОВИХ ПРАВИЛ gigwisetax (tax year 2026).
 * Змінилось правило IRS -> міняємо ТІЛЬКИ тут (+ `verifiedOn`), потім `npx tsx scripts/verify-tax.ts`.
 * Усі generateMetadata / FAQ / приклади беруть числа через estimateTax(), а не руками.
 */
export const TAX_RULES_2026 = {
  verifiedOn: '2026-10-09',
  sources: {
    brackets: 'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill',
    ssWageBase: 'https://www.ssa.gov/oact/cola/cbb.html',
    mileage: 'https://www.irs.gov/tax-professionals/standard-mileage-rates',
    underpaymentRate: 'https://www.irs.gov/newsroom/interest-rates-remain-the-same-for-the-fourth-quarter-of-2026',
  },
  standardDeduction: { single: 16100, married: 32200, hoh: 24150 },
  ssWageBase: 184500,
  // [верхня межа, ставка]
  bracketsSingle: [[12400, .10], [50400, .12], [105700, .22], [201775, .24], [256225, .32], [640600, .35], [Infinity, .37]],
  bracketsMarried: [[24800, .10], [100800, .12], [211400, .22], [403550, .24], [512450, .32], [768700, .35], [Infinity, .37]],
  bracketsHoh: [[17700, .10], [67450, .12], [105700, .22], [201750, .24], [256200, .32], [640600, .35], [Infinity, .37]],
  mileage: { h1: 0.725, h2: 0.76, h2Starts: '2026-07-01' },
  form1099Threshold: { year2026: 2000, year2025AndEarlier: 600 },
  q2Deadline: 'June 15, 2026',
  underpaymentRateQ4_2026: 0.07,
} as const

type Filing = 'single' | 'married' | 'hoh'

export function federalTax(taxable: number, filing: Filing = 'single'): number {
  const br = (filing === 'married' ? TAX_RULES_2026.bracketsMarried : filing === 'hoh' ? TAX_RULES_2026.bracketsHoh : TAX_RULES_2026.bracketsSingle) as readonly (readonly [number, number])[]
  let tax = 0, prev = 0
  for (const [max, rate] of br) {
    if (taxable > prev) tax += (Math.min(taxable, max) - prev) * rate
    prev = max
  }
  return tax
}

/** Та сама логіка, що в GigCalculator.tsx: net -> SE (зі стелею SS) -> стандартний відрахунок -> федеральний -> штат (плоска ставка x taxable). */
export function estimateTaxRaw(gross: number, stateRate = 0, filing: Filing = 'single', mileDeduct = 0) {
  const net = Math.max(0, gross - mileDeduct)
  const seBase = net * 0.9235
  const seCore = Math.min(seBase, TAX_RULES_2026.ssWageBase) * 0.124 + seBase * 0.029
  // Form 8959: +0.9% понад $200k (single/HoH) або $250k (MFJ); без W-2 доходу; не входить у відрахування половини SE.
  const se = seCore + Math.max(0, seBase - (filing === 'married' ? 250000 : 200000)) * 0.009
  const taxable = Math.max(0, net - seCore / 2 - TAX_RULES_2026.standardDeduction[filing])
  const federal = federalTax(taxable, filing)
  const state = taxable * stateRate
  const total = se + federal + state
  return { net, se, federal, state, taxable, total, quarterly: total / 4, takeHome: gross - total }
}

type StateTaxInput = { slug: string; rate: number }

export function isStateTaxEstimateModeled(stateSlug: string): boolean {
  return stateSlug !== 'california'
}

export function estimateTaxForState(gross: number, stateInput: StateTaxInput, filing: Filing = 'single', mileDeduct = 0) {
  const stateTaxModeled = isStateTaxEstimateModeled(stateInput.slug)
  return {
    ...estimateTaxRaw(gross, stateTaxModeled ? stateInput.rate : 0, filing, mileDeduct),
    stateTaxModeled,
  }
}

export function estimateScheduleERawForState(netRentalIncome: number, stateInput: StateTaxInput, filing: Filing = 'single') {
  const stateTaxModeled = isStateTaxEstimateModeled(stateInput.slug)
  return {
    ...estimateScheduleERaw(netRentalIncome, stateTaxModeled ? stateInput.rate : 0, filing),
    stateTaxModeled,
  }
}

export function estimateScheduleERaw(netRentalIncome: number, stateRate = 0, filing: Filing = 'single') {
  const net = Math.max(0, netRentalIncome)
  const taxable = Math.max(0, net - TAX_RULES_2026.standardDeduction[filing])
  const federal = federalTax(taxable, filing)
  const state = taxable * stateRate
  const total = federal + state
  return { net, se: 0, federal, state, taxable, total, quarterly: total / 4, takeHome: net - total }
}

/** Округлені значення так само, як їх показує калькулятор (Math.round на кожному полі окремо). */
export function estimateTax(gross: number, stateRate = 0, filing: Filing = 'single', mileDeduct = 0) {
  const r = estimateTaxRaw(gross, stateRate, filing, mileDeduct)
  return {
    se: Math.round(r.se), federal: Math.round(r.federal), state: Math.round(r.state),
    total: Math.round(r.total), quarterly: Math.round(r.quarterly), takeHome: Math.round(r.takeHome),
  }
}

export function estimateTaxForStateRounded(gross: number, stateInput: StateTaxInput, filing: Filing = 'single', mileDeduct = 0) {
  const r = estimateTaxForState(gross, stateInput, filing, mileDeduct)
  return {
    se: Math.round(r.se), federal: Math.round(r.federal), state: Math.round(r.state),
    total: Math.round(r.total), quarterly: Math.round(r.quarterly), takeHome: Math.round(r.takeHome),
    stateTaxModeled: r.stateTaxModeled,
  }
}

export function mileageRate(date: Date = new Date()): number {
  return date >= new Date(TAX_RULES_2026.mileage.h2Starts) ? TAX_RULES_2026.mileage.h2 : TAX_RULES_2026.mileage.h1
}

/**
 * S-Corp vs sole proprietor comparison (single filer, standard deduction, no QBI, no state tax,
 * no Additional Medicare). Uses the same brackets, standard deduction and Social Security wage base
 * as estimateTaxRaw. Employer half of payroll tax reduces the pass-through income.
 */
export function estimateSCorpComparison(netProfit: number, ownerSalary: number, complianceCost = 2500) {
  const base = TAX_RULES_2026.ssWageBase
  const std = TAX_RULES_2026.standardDeduction.single
  const inc = Math.max(0, netProfit)
  const seBase = inc * 0.9235
  const soleSE = Math.min(seBase, base) * 0.124 + seBase * 0.029
  const soleFed = federalTax(Math.max(0, inc - soleSE / 2 - std))
  const soleTotal = soleSE + soleFed
  const sal = Math.min(Math.max(0, ownerSalary), inc)
  const employer = Math.min(sal, base) * 0.062 + sal * 0.0145
  const scorpPayroll = employer * 2
  const scorpFed = federalTax(Math.max(0, inc - employer - std))
  const scorpTotal = scorpPayroll + scorpFed
  const savings = soleTotal - scorpTotal - complianceCost
  return { soleSE, soleFed, soleTotal, scorpPayroll, scorpFed, scorpTotal, scorpCost: complianceCost, savings }
}
