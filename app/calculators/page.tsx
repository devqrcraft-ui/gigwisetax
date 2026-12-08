// @ts-nocheck
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.gigwisetax.com/calculators' },
  title: "Gig Worker Tax Calculators by Platform & State 2026 | GigWiseTax",
  description: "Free tax-planning estimates for gig workers. Choose a platform and state; state estimates are simplified and are not a complete tax calculation.",
  openGraph: {
    title: "Gig Worker Tax Calculators by Platform & State 2026 | GigWiseTax",
    description: "Free tax-planning estimates for gig workers. Choose a platform and state; state estimates are simplified and are not a complete tax calculation.",
    url: 'https://www.gigwisetax.com/calculators',
    siteName: 'GigWiseTax',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Gig Worker Tax Calculators by Platform & State 2026 | GigWiseTax",
    description: "Free tax-planning estimates for gig workers. Choose a platform and state; state estimates are simplified and are not a complete tax calculation.",
    images: ['/og-image.png'],
  },
};

const PLATFORMS = [
  { slug: "doordash", name: "DoorDash", emoji: "", searches: "Free" },
  { slug: "walmart-spark", name: "Walmart Spark", emoji: "", searches: "Free" },
  { slug: "uber", name: "Uber", emoji: "", searches: "Free" },
  { slug: "etsy", name: "Etsy", emoji: "", searches: "Free" },
  { slug: "onlyfans", name: "OnlyFans", emoji: "", searches: "Free" },
  { slug: "instacart", name: "Instacart", emoji: "", searches: "Free" },
  { slug: "airbnb", name: "Airbnb", emoji: "", searches: "Free" },
  { slug: "amazon-flex", name: "Amazon Flex", emoji: "", searches: "Free" },
  { slug: "lyft", name: "Lyft", emoji: "", searches: "Free" },
];

const TOP_STATES = [
  { slug: "california", name: "California", abbr: "CA", rate: "Not modeled" },
  { slug: "new-york", name: "New York", abbr: "NY", rate: "6.85%" },
  { slug: "texas", name: "Texas", abbr: "TX", rate: "No Tax" },
  { slug: "florida", name: "Florida", abbr: "FL", rate: "No Tax" },
  { slug: "illinois", name: "Illinois", abbr: "IL", rate: "4.95%" },
  { slug: "washington", name: "Washington", abbr: "WA", rate: "No Tax" },
];

export default function CalculatorsIndex() {
  return (
    <div style={{ fontFamily: "'Segoe UI','Helvetica Neue',Arial,sans-serif", background: "#07111F", minHeight: "100vh", color: "rgba(255,255,255,0.9)" }}>

      


      

      <div style={{ background: "linear-gradient(135deg,#1e2d5a,#07111F)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 20px" }}>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#fff", lineHeight: 1.25, marginBottom: 14 }}>
            Gig Worker Tax Calculators — Available Platforms × States
          </h1>
          <p style={{ color: "rgba(255,255,255,.55)", fontSize: 15, lineHeight: 1.7, maxWidth: 700 }}>
            Free, no-signup tax-planning estimates for the platforms and states shown below. State estimates are simplified inputs, not a complete state tax calculation.
          </p>
        </div>
      </div>

      <div className="calculators-platform-list" style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 20px 64px" }}>
        {PLATFORMS.map(platform => (
          <div key={platform.slug} style={{ background: "#07111F", border: "1px solid #d8dce6", borderRadius: 6, overflow: "hidden", marginBottom: 20, boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
            <div style={{ background: "#1a1a2e", padding: "13px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 22 }}></span>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>{platform.name} Tax Calculator</span>
              </div>
              <span style={{ background: "#B22234", color: "#fff", fontSize: 11, padding: "2px 8px", borderRadius: 3, fontWeight: 700 }}>{platform.searches}</span>
            </div>
            <div style={{ padding: "14px 20px", display: "flex", gap: 10, flexWrap: "wrap" }}>
              {TOP_STATES.map(state => (
                <Link key={state.slug} href={`/${platform.slug}/${state.slug}`} style={{ background: '#0a1e35', border: '1px solid #1e3a5a', borderRadius: 4, padding: "8px 14px", textDecoration: "none", color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                  {state.name}
                  <span style={{ color: state.rate === "No Tax" ? "#059669" : "#B22234", fontWeight: 700, fontSize: 11 }}>{state.rate}</span>
                </Link>
              ))}
              <Link href={`/${platform.slug}`} style={{ background: "#1a1a2e", color: "#e8b84b", borderRadius: 4, padding: "8px 14px", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                Choose from all states →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <footer style={{ background: "#1a1a2e", borderTop: "4px solid #B22234", padding: "24px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,.3)" }}>
          © 2026 GigWiseTax.com — Independent estimation tool. Not affiliated with IRS or any government agency.
        </div>
      </footer>
    </div>
  );
}
