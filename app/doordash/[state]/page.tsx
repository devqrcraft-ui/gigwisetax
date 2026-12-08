import { notFound } from 'next/navigation'
import TaxFreshness from '@/app/components/TaxFreshness'

import {estimateTax, TAX_RULES_2026, estimateTaxForStateRounded, isStateTaxEstimateModeled} from '@/lib/tax-rules'
import AuthorBox from '@/app/components/AuthorBox'
import { PLATFORMS, STATES, DEADLINES_2026, DEDUCTIONS } from '@/lib/data'
import GigCalculator from '../GigCalculator'
import type { Metadata } from 'next'

const PLATFORM_SLUG = 'doordash'


export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state: stateSlug } = await params
  const p = PLATFORMS.find(x => x.slug === PLATFORM_SLUG)
  const s = STATES.find(x => x.slug === stateSlug)
  if (!p || !s) return {}
  const stateDescription = !isStateTaxEstimateModeled(s.slug)
    ? 'California state tax is not modeled or included in the displayed federal + SE subtotal.'
    : s.rate === 0
      ? `${s.name} has no state income-tax component in this estimate.`
      : `Includes a simplified ${(s.rate*100).toFixed(2).replace(/\.?0+$/, '')}% state-rate input, not a full state tax calculation.`
  const title = `DoorDash Tax Calculator for ${s.name} 2026 | Free Estimate`
  const description = !isStateTaxEstimateModeled(s.slug)
    ? `DoorDash tax estimate for ${s.name}: federal + SE only, state tax not modeled. Quarterly and mileage planning included.`
    : `Estimate DoorDash self-employment and federal income taxes for ${s.name}. ${stateDescription} Quarterly planning and mileage assumptions are included.`
  const canonicalUrl = `https://www.gigwisetax.com/${p.slug}/${s.slug}`
  return {
    title,
    description,
    keywords: `${p.name} taxes ${s.name}, ${p.name} ${s.abbr} tax calculator 2026, ${p.slug} ${s.slug} self employment tax`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'GigWiseTax',
      images: [{ url: '/og-image.png', width: 1200, height: 630 }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  }
}

export default async function StatePage({ params }: { params: Promise<{ state: string }> }) {
  const { state: stateSlug } = await params
  const platform = PLATFORMS.find(p => p.slug === PLATFORM_SLUG)
  const state    = STATES.find(s => s.slug === stateSlug)
  if (!platform || !state) return notFound()

  const noStateTax   = state.rate === 0
  const stateRateStr = !isStateTaxEstimateModeled(state.slug) ? 'Not modeled (excluded from subtotal)' : state.rate === 0 ? 'No State Income Tax' : `${(state.rate*100).toFixed(2).replace(/\.?0+$/, '')}%`
  const example40 = estimateTaxForStateRounded(40000, state)
  const example50 = estimateTaxForStateRounded(50000, state)
  const deductions   = DEDUCTIONS[PLATFORM_SLUG as keyof typeof DEDUCTIONS] || DEDUCTIONS.doordash

  const card   = { background: '#07111F', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 6, marginBottom: 12, boxShadow: '0 2px 12px rgba(0,0,0,.3)', overflow: 'hidden' as const }
  const cardHd = { background: 'rgba(255,255,255,0.07)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }
  const accent = { width: 3, height: 18, background: '#e8b84b', borderRadius: 2, flexShrink: 0 }


  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': `DoorDash Tax Calculator 2026 — ${state.name}`,
    'url': `https://www.gigwisetax.com/doordash/${state.slug}`,
    'description': `Free DoorDash tax calculator for ${state.name} 2026. ${isStateTaxEstimateModeled(state.slug) ? 'Estimate federal, SE, and simplified state tax.' : 'Shows a federal + SE subtotal only; California state tax is not modeled.'}`,
    'applicationCategory': 'FinanceApplication',
    'operatingSystem': 'Web',
    'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' },
  }

  return (
    <>

      
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"WebPage","name":"DoorDash Tax Calculator ${state.name} 2026","url":"https://www.gigwisetax.com/doordash/${state.slug}","applicationCategory":"FinanceApplication","operatingSystem":"Web","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.gigwisetax.com"},{"@type":"ListItem","position":2,"name":"DoorDash Tax Calculator","item":"https://www.gigwisetax.com/doordash"},{"@type":"ListItem","position":3,"name":"${state.name}","item":"https://www.gigwisetax.com/doordash/${state.slug}"}]}` }} />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 16px 40px' }}>

        {/* Answer-First */}
        <div style={{background:'rgba(232,184,75,0.08)',border:'1px solid rgba(232,184,75,0.25)',borderRadius:8,padding:'14px 18px',marginBottom:20,marginTop:8}}>
          <p style={{margin:0,fontSize:15,lineHeight:1.8,color:'rgba(255,255,255,0.88)'}}>
            {platform.name}{' '}drivers report self-employment income in {state.name}; this estimator applies{' '}
            federal self-employment tax calculated on the model&apos;s net-profit base, subject to the Social Security wage limit, plus federal tax
            {!isStateTaxEstimateModeled(state.slug)
              ? <span>. California state tax is not modeled or included in the subtotal.</span>
              : noStateTax ? '.' : <span> and a simplified state estimate using <strong style={{color:'#e8b84b'}}>{stateRateStr}</strong>.</span>}
            {' '}For a <strong style={{color:'#e8b84b'}}>$40,000</strong> net-profit example, this model estimates{' '}
            <strong style={{color:'#e8b84b'}}>${example40.total.toLocaleString('en-US')}</strong> {isStateTaxEstimateModeled(state.slug) ? 'total' : 'federal + SE subtotal (state tax excluded)'} — about <strong style={{color:'#e8b84b'}}>${example40.quarterly.toLocaleString('en-US')}</strong> per quarter.
            This estimate does not account for your W-2 Social Security wages when applying the wage base or household compensation for Additional Medicare Tax.
          </p>
        </div>

        <p style={{fontSize:13,color:'rgba(255,255,255,0.65)',margin:'-12px 0 16px',fontStyle:'italic' as const}}>By the GigWiseTax Team &nbsp;·&nbsp; ~5 min read &nbsp;·&nbsp; Federal tax inputs verified {TAX_RULES_2026.verifiedOn}</p>

        {/* Key Takeaways */}
        <div style={{background:'rgba(232,184,75,0.08)',border:'1px solid rgba(232,184,75,0.25)',borderRadius:8,padding:'16px 20px',marginBottom:24}}>
          <div style={{fontWeight:800,color:'#e8b84b',marginBottom:10,fontSize:13}}>{'⚡ KEY TAKEAWAYS'}</div>
          <ul style={{margin:0,padding:'0 0 0 18px',fontSize:14,lineHeight:1.9,color:'rgba(255,255,255,0.85)'}}>
            <li>{`$40K net-profit example: this estimator returns ~$${example40.total.toLocaleString('en-US')} ${isStateTaxEstimateModeled(state.slug) ? 'total (state component is simplified)' : 'federal + SE subtotal; California state tax is not modeled'}`}</li>
            <li>{'Self-employment tax generally applies at 15.3% to 92.35% of net earnings, subject to the Social Security wage base and other rules'}</li>
            <li>Eligible, documented business miles: {TAX_RULES_2026.mileage.h1 * 100}¢/mile Jan–Jun and {TAX_RULES_2026.mileage.h2 * 100}¢/mile Jul–Dec 2026. For 10,000 miles in one period, that is ${(10000 * TAX_RULES_2026.mileage.h1).toLocaleString('en-US')} or ${(10000 * TAX_RULES_2026.mileage.h2).toLocaleString('en-US')} (<a href={TAX_RULES_2026.sources.mileage} target="_blank" rel="noopener noreferrer" style={{color:'#e8b84b'}}>IRS rate table</a>).</li>
            <li>{!isStateTaxEstimateModeled(state.slug) ? 'California state tax is not modeled; the estimate excludes it' : noStateTax ? state.name + ' has no state individual income tax in this estimate' : state.name + ' uses a simplified ' + stateRateStr + ' state-rate input; check state rules for your actual liability'}</li>
            <li>{'Potential deductions and credits vary by eligibility and are not all included in this estimate'}</li>
          </ul>
        </div>

        <blockquote style={{borderLeft:'3px solid #e8b84b',padding:'12px 16px 12px 18px',margin:'0 0 20px',background:'rgba(232,184,75,0.05)',borderRadius:'0 6px 6px 0'}}>
          <p style={{margin:0,fontSize:14,color:'rgba(255,255,255,0.75)',fontStyle:'italic' as const,lineHeight:1.7}}>"Self-employed individuals are required to pay self-employment tax and income tax. Self-employment tax includes Social Security and Medicare taxes."</p>
          <cite style={{display:'block',marginTop:8,fontSize:12,color:'#e8b84b',fontStyle:'normal' as const}}>— <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" rel="nofollow" target="_blank" style={{color:'#e8b84b'}}>IRS.gov — Self-Employment Tax</a></cite>
        </blockquote>

        {/* California Prop 22 + AB5 — only shown for CA */}
        {state.slug === 'california' && (
          <div style={{background:'rgba(178,34,52,0.08)',border:'1px solid rgba(178,34,52,0.3)',borderRadius:8,padding:'16px 20px',marginBottom:20}}>
            <div style={{fontWeight:800,color:'#B22234',marginBottom:10,fontSize:13}}>{'🏛 CALIFORNIA DOORDASH: PROP 22 + AB5 — WHAT IT MEANS FOR YOUR TAXES'}</div>
            <p style={{margin:'0 0 12px',fontSize:14,lineHeight:1.8,color:'rgba(255,255,255,0.85)'}}>
              California DoorDash drivers may be covered by <strong style={{color:'#e8b84b'}}>Proposition 22</strong> depending on their work. This estimate includes federal taxes only; California state tax, brackets, credits, local taxes, and an individual state return are not calculated.
            </p>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:12}}>
              {[
                {label:'Prop 22 Status',value:'Active',sub:'Applies only if you qualify',color:'#059669'},
                {label:'State model input',value:stateRateStr,sub:'Simplified, not CA liability',color:'#B22234'},
                {label:'Prop 22 Benefit',value:'120%',sub:'Of min. wage, engaged time only',color:'#e8b84b'},
                {label:'Healthcare Subsidy',value:'≥15 hrs/wk',sub:'Stipend if eligible',color:'#e8b84b'},
              ].map(s => (
                <div key={s.label} style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:4,padding:'10px 14px'}}>
                  <div style={{fontSize:10,fontWeight:700,color:'#8fa8c8',textTransform:'uppercase',letterSpacing:'0.7px',marginBottom:4}}>{s.label}</div>
                  <div style={{fontSize:18,fontWeight:900,color:s.color,marginBottom:2}}>{s.value}</div>
                  <div style={{fontSize:11,color:'#7a9abf'}}>{s.sub}</div>
                </div>
              ))}
            </div>
            <h3 style={{fontSize:15,fontWeight:800,color:'rgba(255,255,255,0.9)',margin:'12px 0 8px'}}>How Prop 22 Affects Your 2026 Tax Bill</h3>
            <ul style={{margin:0,padding:'0 0 0 18px',fontSize:14,lineHeight:1.9,color:'rgba(255,255,255,0.82)'}}>
              <li>You remain an <strong style={{color:'#e8b84b'}}>independent contractor</strong> — DoorDash does not withhold taxes</li>
              <li>Earnings guarantee: <strong style={{color:'#e8b84b'}}>120% of the applicable minimum wage</strong> for engaged time, plus an annually adjusted per-engaged-mile amount. Check the <a href="https://www.treasurer.ca.gov/prop-22" rel="nofollow noopener noreferrer" target="_blank" style={{color:'#e8b84b'}}>California State Treasurer&apos;s current rate</a>.</li>
              <li>On $40K net, this estimator returns SE {`$${example40.se.toLocaleString('en-US')}`} and federal {`$${example40.federal.toLocaleString('en-US')}`} = <strong style={{color:'#e8b84b'}}>{`$${example40.total.toLocaleString('en-US')} federal + SE subtotal`}</strong>; California state tax is not modeled or included.</li>
              <li>Prop 22 classifies qualifying app-based drivers as independent contractors rather than employees; whether it applies to you depends on your facts. This page is not legal advice.</li>
              <li>Quarterly CA estimated tax due: <strong style={{color:'#e8b84b'}}>Apr 15 (30%), Jun 15 (40%), Jan 15 (30%)</strong> (no payment is due Sep 15)</li>
              <li>Eligible business mileage can affect taxable income; this estimate does not calculate the California state-tax effect.</li>
            </ul>
            <blockquote style={{borderLeft:'3px solid #B22234',padding:'10px 14px',margin:'12px 0 0',background:'rgba(178,34,52,0.05)',borderRadius:'0 4px 4px 0'}}>
              <p style={{margin:0,fontSize:13,color:'rgba(255,255,255,0.7)',lineHeight:1.7}}>The California Franchise Tax Board states that independent contractors earning gig income are considered self-employed and may need to make estimated tax payments.</p>
              <cite style={{display:'block',marginTop:6,fontSize:11,color:'#e8b84b',fontStyle:'normal'}}>— <a href="https://www.ftb.ca.gov/file/business/industries/gig-economy.html" rel="nofollow" target="_blank" style={{color:'#e8b84b'}}>California FTB — Gig Economy</a></cite>
            </blockquote>
          </div>
        )}

        {/* Breadcrumb */}
        <div style={{ fontSize: 12, color: '#8fa8c8', padding: '14px 0 10px', display: 'flex', gap: 6, flexWrap: 'wrap' as const }}>
          <a href="/" style={{ color: '#8fa8c8', textDecoration: 'none' }}>Home</a> /
          <a href={`/${platform.slug}`} style={{ color: '#B22234', textDecoration: 'none' }}>{platform.name} Tax</a> /
          <span>{state.name}</span>
        </div>

        {/* Hero */}
        <div style={{ background: '#07111F', borderRadius: 8, padding: 'clamp(14px,4vw,28px)', marginBottom: 24, border: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap' as const, gap: 16 }}>
            <div>
              <div style={{ fontSize: 12, color: '#e8b84b', fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '1px', marginBottom: 8 }}>
                {platform.name} · {state.abbr} · Tax Year 2026
              </div>
              <h1 style={{ fontSize: 22, fontWeight: 900, color: '#fff', margin: '0 0 8px', lineHeight: 1.25 }}>
                {platform.name} Tax Calculator<br/>{state.name} 2026
              </h1>
              <p style={{ color: 'rgba(255,255,255,.75)', fontSize: 14, margin: 0, lineHeight: 1.6, maxWidth: 560 }}>
                Estimate your {platform.name} self-employment taxes in {state.name}. Includes SE tax (15.3%) and federal income tax.
                {!isStateTaxEstimateModeled(state.slug)
                  ? ' California state tax is not modeled or included in this subtotal.'
                  : noStateTax ? ' No state individual income-tax component is modeled.' : ` The simplified ${stateRateStr} state-rate input is not the full state tax schedule.`}
              </p>
            </div>
            <div style={{ background: noStateTax || !isStateTaxEstimateModeled(state.slug) ? 'rgba(5,150,105,.15)' : 'rgba(178,34,52,.15)', border: `1px solid ${noStateTax || !isStateTaxEstimateModeled(state.slug) ? '#059669' : '#B22234'}`, borderRadius: 6, padding: '12px 18px', textAlign: 'center' as const, minWidth: 140 }}>
              <div style={{ fontSize: 11, color: noStateTax || !isStateTaxEstimateModeled(state.slug) ? '#6ee7b7' : '#fca5a5', fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.8px', marginBottom: 4 }}>State Model Input</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: noStateTax || !isStateTaxEstimateModeled(state.slug) ? '#34d399' : '#f87171' }}>{!isStateTaxEstimateModeled(state.slug) ? 'Not modeled' : noStateTax ? '0%' : stateRateStr}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,.65)', marginTop: 2 }}>{!isStateTaxEstimateModeled(state.slug) ? 'Excluded from subtotal' : noStateTax ? 'No state income tax modeled' : 'Simplified rate, not full tax'}</div>
            </div>
          </div>
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, alignItems: 'start' }} className="main-grid">
          <div>
            {/* Calculator */}
            <GigCalculator platform={platform} states={STATES} deadlines={DEADLINES_2026} defaultState={stateSlug} />

            {/* Requirements */}
            <div style={card}>
              <div style={cardHd}>
                <div style={accent}/>
                <span style={{ color: '#fff', fontWeight: 700, fontSize: 16 }}> {platform.name} Tax Requirements — {state.name} 2026</span>
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 12 }} className="three-grid">
                  {[
                    { label: 'SE Tax Rate', value: '15.3%', sub: 'SS + Medicare', color: '#B22234' },
                    { label: `${state.abbr} State Estimate`, value: !isStateTaxEstimateModeled(state.slug) ? 'Not modeled' : noStateTax ? '0%' : stateRateStr, sub: !isStateTaxEstimateModeled(state.slug) ? 'Excluded from subtotal' : noStateTax ? 'No income tax modeled' : 'Simplified input', color: noStateTax || !isStateTaxEstimateModeled(state.slug) ? '#059669' : '#B22234' },
                    { label: 'Quarterly Due Dates', value: '4×/yr', sub: 'Payment rules vary by filer and state', color: '#e8b84b' },
                  ].map(s => (
                    <div key={s.label} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, padding: '14px 16px', textAlign: 'center' as const }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: '#8fa8c8', textTransform: 'uppercase' as const, letterSpacing: '0.7px', marginBottom: 6 }}>{s.label}</div>
                      <div style={{ fontSize: 22, fontWeight: 900, color: s.color, marginBottom: 2 }}>{s.value}</div>
                      <div style={{ fontSize: 11, color: '#7a9abf' }}>{s.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Quarterly table */}
                <h3 style={{ fontSize: 16, fontWeight: 800, color: 'rgba(255,255,255,0.9)', marginBottom: 10 }}>2026 Quarterly Tax Deadlines</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse' as const, fontSize: 13, marginBottom: 20 }}>
                  <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.07)' }}>
                      {['Quarter','Due Date','Federal installment','State guidance'].map(h => (
                        <th key={h} style={{ padding: '10px 14px', color: '#e8b84b', fontWeight: 700, fontSize: 11, textTransform: 'uppercase' as const, letterSpacing: '0.5px', textAlign: 'left' as const }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {DEADLINES_2026.map((d, i) => (
                      <tr key={d.q} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', background: d.isNext ? 'rgba(178,34,52,0.12)' : 'rgba(255,255,255,0.03)' }}>
                        <td style={{ padding: '8px 10px', fontWeight: 800, color: d.isNext ? '#B22234' : 'rgba(255,255,255,0.85)' }}>
                          {d.isNext && <span style={{ background: '#B22234', color: '#fff', fontSize: 12, padding: '2px 4px', borderRadius: 2, marginRight: 5 }}>NEXT</span>}
                          {d.q} 2026
                        </td>
                        <td style={{ padding: '8px 10px', fontWeight: 700, color: d.isNext ? '#B22234' : 'rgba(255,255,255,0.85)' }}>{d.due}</td>
                        <td style={{ padding: '8px 10px', color: '#059669', fontWeight: 600, fontSize: 14 }}>If required</td>
                        <td style={{ padding: '8px 10px', fontSize: 14 }}>
                          {noStateTax
                            ? <span style={{ color: '#059669', fontWeight: 600 }}>No state income-tax component modeled</span>
                            : <span style={{ color: 'rgba(255,255,255,0.85)' }}>Check state payment rules</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p style={{ margin: '-12px 0 16px', fontSize: 12, color: '#8fa8c8', lineHeight: 1.6 }}>Dates shown are federal installment due dates. Whether you must pay federally depends on withholding and safe-harbor rules; state requirements vary by jurisdiction.</p>

                {/* Deductions */}
                <h3 style={{ fontSize: 16, fontWeight: 800, color: 'rgba(255,255,255,0.9)', marginBottom: 10 }}>Top Tax Deductions for {platform.name} Workers in {state.name}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }} className="form-grid">
                  {deductions.map((d: string) => (
                    <div key={d} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, padding: '8px 10px', fontSize: 14, color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>{d}</div>
                  ))}
                </div>

                {/* FAQ */}
                <h3 style={{ fontSize: 16, fontWeight: 800, color: 'rgba(255,255,255,0.9)', marginBottom: 14 }}>FAQ — {platform.name} Taxes in {state.name} 2026</h3>
                {[
                  {
                    q: `How much is ${platform.name} tax in ${state.name}?`,
                    a: !isStateTaxEstimateModeled(state.slug)
                      ? `For a $50,000 net-profit example, the federal + SE subtotal is about $${example50.total.toLocaleString('en-US')}; California state tax is not modeled or included.`
                      : noStateTax
                      ? `This model includes federal SE and income tax and no ${state.name} individual-income-tax component. Other local or business taxes are not modeled.`
                      : `For a $50,000 net-profit example, this estimator returns about $${example50.total.toLocaleString('en-US')} combined, including a simplified ${stateRateStr} state-rate input. This is not the state's full tax schedule; actual liability depends on state brackets, deductions, credits, and local taxes.`,
                  },
                  {
                    q: `Do I need to make quarterly payments in ${state.name}?`,
                    a: !isStateTaxEstimateModeled(state.slug)
                      ? 'Federal estimated payments may be required based on withholding and safe-harbor rules. California state payments are not included in this estimate.'
                      : noStateTax
                      ? `Federal estimated payments may be required depending on expected tax after withholding and safe-harbor rules. This model includes no ${state.name} individual-income-tax component; check the state revenue department for other state or local obligations.`
                      : `Federal and state estimated payments depend on your full return, withholding, and jurisdiction-specific thresholds. Check the ${state.name} revenue department for state due dates and requirements.`,
                  },
                  {
                    q: `What is the self-employment tax rate for ${platform.name} in ${state.name}?`,
                    a: `This estimator applies the shared federal Schedule SE rules to the modeled net-profit base. It does not combine W-2 or spouse wages when evaluating Additional Medicare effects. ${!isStateTaxEstimateModeled(state.slug) ? 'California state tax is not modeled or included in the subtotal.' : noStateTax ? 'No state individual-income-tax component is modeled.' : `The ${stateRateStr} state-rate input is simplified and not a full state tax schedule.`}`,
                  },
                  {
                    q: `What mileage rate can DoorDash drivers deduct in ${state.name} in 2026?`,
                    a: `For 2026, the standard business mileage rates are ${TAX_RULES_2026.mileage.h1 * 100} cents per mile for January–June and ${TAX_RULES_2026.mileage.h2 * 100} cents from July 1. The deduction depends on qualifying business miles and when they were driven.`,
                  },
                  {
                    q: `Does the No Tax on Tips law apply to DoorDash drivers in ${state.name}?`,
                    a: `The calculator does not apply a tip-income deduction. Whether tips qualify for any federal deduction depends on current IRS rules and your circumstances; check the applicable IRS instructions before filing.`,
                  },
                ].map((item, i) => (
                  <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 10, marginBottom: 8 }}>
                    <div style={{ fontWeight: 700, color: 'rgba(255,255,255,0.9)', fontSize: 16, marginBottom: 6 }}>Q: {item.q}</div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 1.7 }}>{item.a}</div>
                  </div>
                ))}

                <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, padding: 12, fontSize: 14, color: '#8fa8c8', lineHeight: 1.6 }}>
                   <strong>Disclaimer:</strong> Estimates only. Verify with your state revenue department or a CPA.
                </div>
              </div>
            </div>

            {/* Other states */}
            <div style={card}>
              <div style={cardHd}>
                <div style={accent}/>
                <span style={{ color: '#fff', fontWeight: 700, fontSize: 16 }}> {platform.name} Tax in Other States</span>
              </div>
              <div style={{ padding: 12, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6 }} className="p-grid">
                {STATES.filter(s => s.slug !== stateSlug).slice(0, 12).map(s => (
                  <a key={s.slug} href={`/${PLATFORM_SLUG}/${s.slug}`} style={{ textDecoration: 'none' }}>
                    <div style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, padding: '6px 8px', textAlign: 'center' as const, background: 'rgba(255,255,255,0.03)' }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: 'rgba(255,255,255,0.9)', marginBottom: 1 }}>{s.abbr}</div>
                      <div style={{ fontSize: 13, color: s.rate === 0 ? '#059669' : '#B22234', fontWeight: 600 }}>{s.rate === 0 ? 'No Tax' : `${(s.rate*100).toFixed(1)}%`}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 16 }}>
            <div style={{ background: '#07111F', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 6, overflow: 'hidden' as const }}>
              <div style={{ background: 'rgba(255,255,255,0.07)', padding: '10px 16px' }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,.7)', textTransform: 'uppercase' as const, letterSpacing: '1px' }}> Other Platforms in {state.abbr}</span>
              </div>
              {PLATFORMS.filter(p => p.slug !== PLATFORM_SLUG).map(p => (
                <a key={p.slug} href={`/${p.slug}/${state.slug}`} style={{ textDecoration: 'none' }}>
                  <div style={{ padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'rgba(255,255,255,0.85)' }}>
                    <span style={{ fontSize: 15, fontWeight: 500 }}>{p.name} in {state.abbr}</span>
                    <span style={{ fontSize: 13, color: '#B22234', fontWeight: 700 }}>{p.searches}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      
      <TaxFreshness />
<AuthorBox />
      <style>{`
        @media(max-width:960px){.main-grid{grid-template-columns:1fr!important}.form-grid{grid-template-columns:1fr!important}.p-grid{grid-template-columns:repeat(3,1fr)!important}}@media(max-width:600px){.three-grid{grid-template-columns:1fr!important}.p-grid{grid-template-columns:repeat(2,1fr)!important}}
      `}</style>
    </>
  )
}
