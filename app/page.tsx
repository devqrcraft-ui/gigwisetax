import HomeClient from './home-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '1099 Tax Calculator 2026 for Gig Workers | Free Estimate',
  description: 'Estimate 2026 self-employment, federal, and state taxes for gig income. Choose a platform, mileage, filing status, and state to see a planning estimate. Free; no signup.',
  alternates: { canonical: 'https://www.gigwisetax.com' },
  openGraph: {
    title: '1099 Tax Calculator 2026 for Gig Workers | Free Estimate',
    description: 'Estimate 2026 self-employment, federal, and state taxes for gig income. Choose a platform, mileage, filing status, and state to see a planning estimate. Free; no signup.',
    url: 'https://www.gigwisetax.com',
    siteName: 'GigWiseTax',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"SoftwareApplication","name":"GigWiseTax Gig and Rental Tax Estimator","url":"https://www.gigwisetax.com","description":"Free planning estimate of self-employment, federal, and simplified state income tax for gig workers, with Schedule E and Schedule C scenarios for Airbnb rentals.","applicationCategory":"FinanceApplication","operatingSystem":"All","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}` }} />
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How much self-employment tax do gig workers pay in 2026?","acceptedAnswer":{"@type":"Answer","text":"For Schedule C self-employment income, SE tax is generally calculated using 92.35% of net earnings and the Social Security and Medicare rates. Tax treatment can differ for rental and other income; this calculator does not classify income."}},{"@type":"Question","name":"Do I need to pay quarterly taxes as a gig worker?","acceptedAnswer":{"@type":"Answer","text":"Estimated payments may generally be required if you expect to owe at least $1,000 after withholding and credits. Safe-harbor rules and exceptions apply; review current IRS guidance."}},{"@type":"Question","name":"What tax forms will a gig platform send?","acceptedAnswer":{"@type":"Answer","text":"The tax form depends on the platform, payment arrangement, and current reporting rules. A form threshold does not determine whether income is taxable or reportable."}},{"@type":"Question","name":"How much should I set aside for taxes as a gig worker?","acceptedAnswer":{"@type":"Answer","text":"There is no single percentage that fits every worker. An estimate depends on net profit, filing status, other income, withholding, credits, and state or local rules."}}]}` }} />
      <main><HomeClient /></main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"Organization","name":"the GigWiseTax Team","url":"https://www.gigwisetax.com"}` }} />

      <div style={{background:'#0a0f1e',color:'#e2e8f0',fontFamily:'system-ui,sans-serif'}}>

        <section style={{maxWidth:'960px',margin:'0 auto',padding:'0 16px 16px'}}>
          <h2 style={{fontSize:'clamp(18px,3vw,24px)',fontWeight:800,color:'#a5b4fc',marginBottom:'8px'}}>Tax Calculators by Category</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:'10px'}}>
            {[
              ['/1099-tax-calculator-2026','1099 Tax Calculator 2026','Self-employment income'],
              ['/deadlines','Tax Deadlines 2026','Quarterly payment dates'],
              ['/deductions','Top Deductions','Write-offs for gig workers'],
              ['/gig-worker-taxes-2026','Gig Tax Guide 2026','Complete 2026 overview'],
              ['/calculators','All Calculators','Browse every tool'],
            ].map(([href, label, desc]) => (
              <a key={href} href={href} style={{display:'block',padding:'10px 12px',borderRadius:'10px',background:'rgba(99,102,241,0.05)',border:'1px solid rgba(99,102,241,0.15)',color:'#e2e8f0',textDecoration:'none'}}>
                <div style={{fontSize:'14px',fontWeight:700,color:'#a5b4fc',marginBottom:'3px'}}>{label}</div>
                <div style={{fontSize:'14px',opacity:0.75}}>{desc}</div>
              </a>
            ))}
          </div>
        </section>

        <section style={{maxWidth:'960px',margin:'0 auto',padding:'0 16px 20px'}}>
          <h2 style={{fontSize:'clamp(18px,3vw,24px)',fontWeight:800,color:'#a5b4fc',marginBottom:'8px'}}>Watch: GigWiseTax on YouTube</h2>
          <p style={{fontSize:'14px',lineHeight:1.7,opacity:0.8,margin:'0 0 12px'}}>The 45-second tour: how 1099 tax stacks up, every major platform, all 50 states + DC, and the four quarterly dates. Budgeting uneven gig income? The weekly-pay spreadsheet tour is linked too.</p>
          <div style={{display:'flex',gap:'10px',flexWrap:'wrap'}}>
            <a href="https://youtu.be/KIp26kNL1Fo" target="_blank" rel="noopener" style={{display:'inline-block',padding:'10px 18px',borderRadius:'8px',background:'#e8b84b',color:'#07111F',fontWeight:800,fontSize:'14px',textDecoration:'none'}}>▶ Watch the 45-second tour</a>
            <a href="https://youtu.be/6gumH58KcTI" target="_blank" rel="noopener" style={{display:'inline-block',padding:'10px 18px',borderRadius:'8px',border:'1px solid rgba(232,184,75,0.5)',color:'#e8b84b',fontWeight:700,fontSize:'14px',textDecoration:'none'}}>Weekly-pay budget spreadsheet (Etsy shop)</a>
          </div>
        </section>

        <section style={{maxWidth:'960px',margin:'0 auto',padding:'0 16px 20px'}}>
          <h2 style={{fontSize:'clamp(18px,3vw,24px)',fontWeight:800,color:'#a5b4fc',marginBottom:'8px'}}>Frequently Asked Questions — Gig Worker Taxes 2026</h2>
          <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
            <div><h3 style={{fontSize:'16px',fontWeight:700,color:'#c7d2fe',marginBottom:'6px'}}>How much self-employment tax do gig workers pay in 2026?</h3><p style={{fontSize:'14px',lineHeight:1.7,opacity:0.8,margin:0}}>For Schedule C self-employment income, SE tax is generally calculated using 92.35% of net earnings and the Social Security and Medicare rates. Tax treatment can differ for rental and other income; this calculator does not classify income.</p></div>
            <div><h3 style={{fontSize:'16px',fontWeight:700,color:'#c7d2fe',marginBottom:'6px'}}>Do I need to pay quarterly taxes as a gig worker?</h3><p style={{fontSize:'14px',lineHeight:1.7,opacity:0.8,margin:0}}>Usually, if you expect to owe $1,000 or more after withholding and credits. Exceptions and safe-harbor rules apply, such as paying at least 90% of the current-year tax or 100% of the prior-year tax (110% for higher earners). 2026 deadlines: April 15, June 15, September 15, and January 15, 2027.</p></div>
            <div><h3 style={{fontSize:'16px',fontWeight:700,color:'#c7d2fe',marginBottom:'6px'}}>What tax forms will a gig platform send?</h3><p style={{fontSize:'14px',lineHeight:1.7,opacity:0.8,margin:0}}>The tax form depends on the platform, payment arrangement, and current reporting rules. A form threshold does not determine whether income is taxable or reportable.</p></div>
            <div><h3 style={{fontSize:'16px',fontWeight:700,color:'#c7d2fe',marginBottom:'6px'}}>How much should I set aside for taxes as a gig worker?</h3><p style={{fontSize:'14px',lineHeight:1.7,opacity:0.8,margin:0}}>There is no single percentage that fits every worker. An estimate depends on net profit, filing status, other income, withholding, credits, and state or local rules.</p></div>
          </div>
        </section>

      {/* Popular Calculators by State — SEO internal links */}
      <section style={{width:'100%',maxWidth:1100,margin:'0 auto',padding:'20px 16px 16px',boxSizing:'border-box'}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8,justifyContent:'center'}}>
          <div style={{width:3,height:20,background:'#B22234',borderRadius:2}}/>
          <span style={{fontSize:13,fontWeight:800,color:'#e8b84b',letterSpacing:'1.5px',textTransform:'uppercase'}}>All Platforms · All States</span>
        </div>
        <h2 style={{fontSize:24,fontWeight:900,color:'#fff',textAlign:'center',marginBottom:4}}>Popular Calculators by State</h2>
        <p style={{textAlign:'center',fontSize:14,color:'rgba(255,255,255,0.5)',marginBottom:12}}>
          Free planning estimate for self-employment, federal, and simplified state taxes, with a separate Airbnb rental-income scenario.
        </p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:8}} className="state-calc-grid">
          {[
            ["/doordash/california","DoorDash — California"],
            ["/doordash/texas","DoorDash — Texas"],
            ["/doordash/florida","DoorDash — Florida"],
            ["/doordash/new-york","DoorDash — New York"],
            ["/doordash/illinois","DoorDash — Illinois"],
            ["/uber/california","Uber — California"],
            ["/uber/texas","Uber — Texas"],
            ["/uber/florida","Uber — Florida"],
            ["/uber/new-york","Uber — New York"],
            ["/uber/washington","Uber — Washington"],
            ["/onlyfans/california","OnlyFans — California"],
            ["/onlyfans/florida","OnlyFans — Florida"],
            ["/onlyfans/new-york","OnlyFans — New York"],
            ["/onlyfans/nevada","OnlyFans — Nevada"],
            ["/onlyfans/texas","OnlyFans — Texas"],
            ["/instacart/california","Instacart — California"],
            ["/instacart/texas","Instacart — Texas"],
            ["/instacart/illinois","Instacart — Illinois"],
            ["/instacart/new-york","Instacart — New York"],
            ["/instacart/georgia","Instacart — Georgia"],
            ["/airbnb/california","Airbnb — California"],
            ["/airbnb/florida","Airbnb — Florida"],
            ["/airbnb/new-york","Airbnb — New York"],
            ["/airbnb/washington","Airbnb — Washington"],
            ["/airbnb/colorado","Airbnb — Colorado"],
            ["/amazon-flex/california","Amazon Flex — California"],
            ["/amazon-flex/texas","Amazon Flex — Texas"],
            ["/amazon-flex/florida","Amazon Flex — Florida"],
            ["/amazon-flex/new-york","Amazon Flex — New York"],
            ["/amazon-flex/ohio","Amazon Flex — Ohio"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="state-calc-link" style={{
              display:'block',
              padding:'10px 12px',
              borderRadius:8,
              border:'1px solid rgba(255,255,255,0.1)',
              background:'rgba(255,255,255,0.04)',
              color:'#c8d8ec',
              textDecoration:'none',
              textAlign:'center',
              fontSize:16,
              fontWeight:700,
              lineHeight:1.3,
              transition:'all .15s ease',
              boxSizing:'border-box',
            }}
>
              {label}
            </a>
          ))}
        </div>
        <style>{'.state-calc-grid{} @media(min-width:640px){.state-calc-grid{grid-template-columns:repeat(3,1fr)!important;}} @media(min-width:960px){.state-calc-grid{grid-template-columns:repeat(5,1fr)!important;}}'}</style>
      </section>

      </div>
    </>
  );
}
