'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import BehindOnTaxes from '@/app/components/BehindOnTaxes'
import ShopCTA from '@/app/components/ShopCTA'
import { estimateTaxForState } from '@/lib/tax-rules'
import PartnerCTA from '@/app/PartnerCTA'
import ResultActions from '@/app/components/ResultActions'
import { MILEAGE_RATE_H1_2026, MILEAGE_RATE_H2_2026 } from '@/lib/data'

interface State { slug: string; name: string; abbr: string; rate: number }
interface Platform { slug: string; name: string; emoji: string }
interface Deadline { q: string; period: string; due: string; days: number }
type FilingStatus = 'single' | 'married' | 'hoh'

const parseNum = (s: string): number => {
  const t = s.replace(/[\s,$]/g, '')
  if (t === '') return 0
  if (/^\d+\.\d{3}$/.test(t) || (t.match(/\./g) || []).length > 1) return NaN
  return /^(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN
}
const MAX_EARNINGS = 10000000
const MAX_MILES = 500000

export default function GigCalculator({
  platform, states, deadlines, defaultState
}: {
  platform: Platform
  states: State[]
  deadlines: Deadline[]
  defaultState?: string
}) {
  const router = useRouter()
  const [income, setIncome]     = useState('')
  const [milesH1, setMilesH1]   = useState('')
  const [milesH2, setMilesH2]   = useState('')
  const [stateSlug, setStateSlug] = useState(defaultState && states.some(s => s.slug === defaultState) ? defaultState : 'california')
  const [filing, setFiling]     = useState<FilingStatus>('single')
  const [result, setResult]     = useState<any>(null)
  const [inputError, setInputError] = useState('')

  useEffect(() => {
    if (defaultState && states.some(s => s.slug === defaultState)) {
      setStateSlug(defaultState)
    }
  }, [defaultState, states])

  const fmt = (n: number) => '$' + Math.round(n || 0).toLocaleString('en-US')
  const nextIdx = deadlines.findIndex(d => new Date(d.due + ' 23:59:59').getTime() >= Date.now())

  const calculate = () => {
    const gross = parseNum(income)
    const miH1 = parseNum(milesH1)
    const miH2 = parseNum(milesH2)
    if ([gross, miH1, miH2].some(Number.isNaN)) { setInputError('Use numbers only in earnings and miles (digits and one decimal point). For thousands use a comma, e.g. 50,000.'); setResult(null); return }
    if (gross > MAX_EARNINGS || miH1 > MAX_MILES || miH2 > MAX_MILES) { setInputError('That number is larger than this calculator supports. Please check earnings and miles.'); setResult(null); return }
    setInputError('')
    if (!gross) { setInputError('Enter your annual earnings to calculate.'); setResult(null); return }


    const mileDeduct = (miH1 * MILEAGE_RATE_H1_2026) + (miH2 * MILEAGE_RATE_H2_2026)
    const net = Math.max(0, gross - mileDeduct)
    const st = states.find(s => s.slug === stateSlug)
    const taxRaw = estimateTaxForState(gross, st ?? { slug: 'unknown', rate: 0.05 }, filing === 'married' ? 'married' : filing === 'hoh' ? 'hoh' : 'single', mileDeduct)
    const seTax = taxRaw.se
    const federal = taxRaw.federal
    const stateTax = taxRaw.state
    const total = taxRaw.total
    setResult({ over: mileDeduct > gross, gross, mileDeduct, net, seTax, federal, stateTax, total, quarterly: total / 4, rate: ((total / gross) * 100).toFixed(1), stateAbbr: st?.abbr ?? '?', stateTaxModeled: taxRaw.stateTaxModeled })
  }

  const card    = { background: '#07111F', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 6, marginBottom: 12, boxShadow: '0 2px 12px rgba(0,0,0,.3)', overflow: 'hidden' as const }
  const cardHd  = { background: 'rgba(255,255,255,0.07)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }
  const accent  = { width: 3, height: 18, background: '#e8b84b', borderRadius: 2, flexShrink: 0 }
  const lbl     = { display: 'block', fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' as const, letterSpacing: '0.8px', marginBottom: 6 }
  const inp     = { width: '100%', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, padding: '10px 12px', fontSize: 14, color: 'rgba(255,255,255,0.9)', background: 'rgba(255,255,255,0.07)', boxSizing: 'border-box' as const }
  const btnDark = { background: 'rgba(255,255,255,0.07)', color: '#fff', padding: '13px 0', borderRadius: 4, fontSize: 14, fontWeight: 800, cursor: 'pointer', textAlign: 'center' as const, width: '100%', letterSpacing: '0.3px' }
  const btnRed  = { background: '#B22234', color: '#fff', padding: '10px 0', borderRadius: 4, fontSize: 16, fontWeight: 700, cursor: 'pointer', textAlign: 'center' as const, width: '100%' }
  const btnGray = { background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.85)', padding: '8px 14px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer', textAlign: 'center' as const, border: '1px solid rgba(255,255,255,0.15)', whiteSpace: 'nowrap' as const }

  return (
    <>
      <div style={card}>
        <div style={cardHd}>
          <div style={accent}/>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: 16 }}>{platform.name} Tax Calculator 2026</span>
          <span style={{ marginLeft: 'auto', background: 'rgba(255,255,255,.08)', color: 'rgba(255,255,255,.6)', fontSize: 13, padding: '3px 9px', borderRadius: 3 }}>IRS Schedule SE</span>
        </div>
        <div style={{ padding: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 10 }} className="form-grid">
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={lbl}> Annual {platform.name} Earnings Before Mileage and Expenses (USD)</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.55)', fontWeight: 700 }}>$</span>
                <input style={{ ...inp, paddingLeft: 24 }} type="text" inputMode="decimal" value={income} onChange={e => setIncome(e.target.value)} placeholder="e.g. 45,000"/>
              </div>

          {/* INCOME PRESETS */}
          <div style={{display:'flex',flexWrap:'wrap',gap:'6px',marginTop:'8px',marginBottom:'4px'}}>
            {[['20000','$20k'],['50000','$50k'],['100000','$100k'],['250000','$250k'],['500000','$500k']].map(([v,l])=>(
              <button key={v} onClick={()=>setIncome(v)} style={{padding:'4px 10px',borderRadius:'20px',border:'1px solid rgba(232,184,75,0.35)',background:'rgba(20,35,60,0.9)',color:'#e8b84b',fontSize:'12px',fontWeight:600,cursor:'pointer'}}>{l}</button>
            ))}
          </div>
            </div>
            <div>
              <label style={lbl} htmlFor="state-of-residence-0"> State of Residence</label>
              <select style={inp}  id="state-of-residence-0" value={stateSlug} onChange={e => {
                const nextState = states.find(s => s.slug === e.target.value)
                if (nextState && nextState.slug !== defaultState) {
                  if ((income || milesH1 || milesH2) && !window.confirm('Opening the selected state page will clear the current calculator inputs. Continue?')) {
                    return
                  }
                  router.push(`/${platform.slug}/${nextState.slug}`)
                }
              }}>
                {states.map(s => (
                  <option key={s.slug} value={s.slug}>
                    {s.name} {s.slug === 'california' ? '(state tax not modeled)' : s.rate === 0 ? '(No State Tax)' : `(${(s.rate*100).toFixed(2).replace(/\.?0+$/, '')}%)`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={lbl} htmlFor="filing-status-1"> Filing Status</label>
              <select style={inp}  id="filing-status-1" value={filing} onChange={e => setFiling(e.target.value as any)}>
                <option value="single">Single</option>
                <option value="married">Married Filing Jointly</option>
                <option value="hoh">Head of Household</option>
              </select>
            </div>
            <div>
              <label style={lbl}> Miles Driven Jan–Jun (72.5¢/mi)</label>
              <input style={inp} type="text" inputMode="decimal" value={milesH1} onChange={e => setMilesH1(e.target.value)} placeholder="e.g. 5,000"/>
            </div>
            <div>
              <label style={lbl}> Miles Driven Jul–Dec (76¢/mi)</label>
              <input style={inp} type="text" inputMode="decimal" value={milesH2} onChange={e => setMilesH2(e.target.value)} placeholder="e.g. 5,000"/>
            </div>
          </div>
          {inputError && (<div role="alert" style={{ background: 'rgba(178,34,52,0.15)', border: '1px solid rgba(178,34,52,0.5)', color: '#fecaca', borderRadius: 4, padding: '8px 12px', fontSize: 13, margin: '0 0 10px' }}>{inputError}</div>)}
          <button type="button" style={{...btnDark, border: 'none', fontFamily: 'inherit', minHeight: 44, background: income ? "#4CAF50" : "rgba(255,255,255,0.07)", transition: "background 0.2s"}} onClick={calculate}> Calculate {platform.name} Tax Estimate</button>
        </div>
      </div>

      {result && (
        <div style={card}>
          <div style={cardHd}>
            <div style={accent}/>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 16 }}> Your {platform.name} Tax Estimate{result.stateTaxModeled ? '' : ': federal + SE subtotal; CA tax not modeled'}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderBottom: '1px solid rgba(255,255,255,0.1)' }} className="results-row">
            {[
              result.mileDeduct > 0 ? { label: 'Mileage Deduction', val: fmt(result.mileDeduct), sub: 'split-rate 2026', hi: false } : null,
              { label: 'SE Tax',  val: fmt(result.seTax),    sub: 'Schedule SE',          hi: false },
              { label: 'Federal Tax',    val: fmt(result.federal),  sub: 'Estimated',             hi: false },
              { label: `${result.stateAbbr} State Estimate`, val: result.stateTaxModeled ? fmt(result.stateTax) : 'Not modeled', sub: result.stateTaxModeled ? 'Simplified rate input' : 'Excluded from subtotal', hi: false },
              { label: result.stateTaxModeled ? 'Total Annual' : 'Federal + SE Subtotal',   val: fmt(result.total),    sub: result.stateTaxModeled ? `${result.rate}% effective rate` : 'California state tax excluded', hi: true  },
            ].filter(Boolean).map((r, i) => (
              <div key={r.label} style={{ padding: '10px 10px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none', background: r.hi ? 'rgba(178,34,52,0.12)' : 'rgba(255,255,255,0.05)', borderLeft: r.hi ? '4px solid #B22234' : 'none' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#8fa8c8', textTransform: 'uppercase' as const, letterSpacing: '0.7px', marginBottom: 8, lineHeight: 1.4 }}>{r.label}</div>
                <div style={{ fontSize: 20, fontWeight: 900, color: r.hi ? '#B22234' : 'rgba(255,255,255,0.85)', marginBottom: 4 }}>{r.val}</div>
                <div style={{ fontSize: 13, color: '#7a9abf' }}>{r.sub}</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '12px 20px' }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>
              {result.stateTaxModeled ? <>Modeled effective rate: <strong>{result.rate}%</strong>. Planning estimate only; state tax uses a simplified input and other income, withholding, and credits are not included.</> : 'Federal + SE subtotal only; California state tax is not included.'}
            </span>
          </div>

          {result.over && (<div style={{ background: 'rgba(232,184,75,0.1)', borderBottom: '1px solid rgba(232,184,75,0.3)', padding: '10px 20px', fontSize: 13, color: '#fcd34d', lineHeight: 1.6 }}>Your mileage deduction ({fmt(result.mileDeduct)}) is larger than the earnings you entered, so net profit is shown as $0. Check that miles and earnings cover the same period.</div>)}
          <ResultActions platformName={platform.name} stateAbbr={result.stateAbbr} seTax={result.seTax} federal={result.federal} stateTax={result.stateTax} stateTaxModeled={result.stateTaxModeled} total={result.total} quarterly={result.quarterly} />
          <div style={{ padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap' as const, gap: 8 }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: 'rgba(255,255,255,0.9)' }}> Your 2026 Quarterly Payment Schedule</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button style={{...btnRed, border:'none', cursor:'pointer'}} onClick={() => {
                  const dates = [
                    {q:'Q1 2026',date:'20260415'},
                    {q:'Q2 2026',date:'20260615'},
                    {q:'Q3 2026',date:'20260915'},
                    {q:'Q4 2026',date:'20270115'},
                  ];
                  (nextIdx === -1 ? [] : dates.slice(nextIdx)).forEach(d => {
                    const title = encodeURIComponent(d.q + (result.stateTaxModeled ? ' Estimated Tax - ' : ' Federal + SE subtotal - ') + fmt(result.quarterly));
                    const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + title + '&dates=' + d.date + '/' + d.date;
                    window.open(url, '_blank');
                  });
                }}>+ Add All to Google Calendar</button>
                <button style={{...btnGray, border:'none', cursor:'pointer'}} onClick={() => {
                  const lines = deadlines.map(d => d.q + ' 2026 — ' + d.due + ': ' + fmt(result.quarterly)).join('\n')
                  const text = 'Quarterly Tax Schedule 2026\n' + lines + '\n' + (result.stateTaxModeled ? 'Total: ' : 'Federal + SE subtotal (state tax excluded): ') + fmt(result.total)
                  try {
                    const ta = document.createElement('textarea')
                    ta.value = text
                    ta.style.position = 'fixed'
                    ta.style.opacity = '0'
                    document.body.appendChild(ta)
                    ta.focus()
                    ta.select()
                    document.execCommand('copy')
                    document.body.removeChild(ta)
                    const el = document.getElementById('copy-sched-btn')
                    if (el) { el.textContent = '✓ Copied!'; setTimeout(() => { if(el) el.textContent = ' Copy schedule' }, 2000) }
                  } catch(e) {
                    navigator.clipboard.writeText(text).catch(()=>{})
                  }
                }} id="copy-sched-btn"> Copy schedule</button>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }} className="q-grid">
              {deadlines.map((d, i) => (
                <div key={d.q} style={{ border: i === nextIdx ? '2px solid #B22234' : '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: 10, background: i === nextIdx ? 'rgba(178,34,52,0.12)' : 'rgba(255,255,255,0.04)', position: 'relative' as const }}>
                  {i === nextIdx && <div style={{ position: 'absolute', top: -10, left: 8, background: '#B22234', color: '#fff', fontSize: 12, padding: '2px 6px', borderRadius: 3, fontWeight: 800 }}> NEXT</div>}
                  <div style={{ fontSize: 14, fontWeight: 800, color: 'rgba(255,255,255,0.9)', marginBottom: 2 }}>{d.q} 2026</div>
                  <div style={{ fontSize: 13, color: '#7a9abf', marginBottom: 4 }}>{d.due}</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: i === nextIdx ? '#B22234' : 'rgba(255,255,255,0.85)', marginBottom: 6 }}>{fmt(result.quarterly)}</div>
                  {nextIdx !== -1 && i >= nextIdx && (<button style={{...btnRed, border:'none', cursor:'pointer', width:'100%'}} onClick={() => {
                    const calDates = ['20260415','20260615','20260915','20270115'];
                    const title = encodeURIComponent(d.q + (result.stateTaxModeled ? ' 2026 Estimated Tax - ' : ' 2026 Federal + SE subtotal - ') + fmt(result.quarterly));
                    const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + title + '&dates=' + calDates[i] + '/' + calDates[i];
                    window.open(url, '_blank');
                  }}>+ Calendar</button>)}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, background: 'rgba(232,184,75,0.1)', border: '1px solid rgba(232,184,75,0.3)', borderRadius: 4, padding: '10px 14px', fontSize: 14, color: '#fcd34d', lineHeight: 1.6 }}>
               <strong>Disclaimer:</strong> Estimates for planning only. Consult a licensed CPA or visit IRS.gov for official guidance.
            </div>
          <PartnerCTA sid="doordash" />
          <BehindOnTaxes page="doordash" />
          </div>
        </div>
      )}


      <div style={{ margin: '24px 0 0', padding: '20px 24px', background: 'rgba(232,184,75,0.08)', border: '1px solid rgba(232,184,75,0.25)', borderRadius: 12 }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#e8b84b', marginBottom: 6 }}>Ready to file your 1099 taxes?</div>
        <div style={{ fontSize: 14, color: '#8fa8c8', marginBottom: 14, lineHeight: 1.6 }}>Compare the best tax software for gig workers in 2026 and see which saves you the most.</div>
        <a href="/blog/best-tax-software-for-gig-workers-2026" style={{ display: 'inline-block', background: '#e8b84b', color: '#07111F', fontWeight: 800, fontSize: 14, padding: '10px 20px', borderRadius: 8, textDecoration: 'none' }}>See recommended tax software →</a>
      </div>
      <ShopCTA product="delivery" page="doordash" />
      <style>{`
        @media(max-width:960px){
          .results-row{grid-template-columns:1fr 1fr!important}
          .q-grid{grid-template-columns:1fr 1fr!important}
          .form-grid{grid-template-columns:1fr!important}
        }
        @media(max-width:480px){
          .results-row{grid-template-columns:1fr!important}
        }
      `}</style>
    </>
  )
}
