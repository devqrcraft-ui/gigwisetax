import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      // ── promo redirect layer /go/* (videos, Pinterest, link-in-bio) ──
      { source: '/go', destination: '/', permanent: false },
      { source: '/go/etsy', destination: 'https://www.etsy.com/shop/GigLedgerLoop', permanent: false },
      { source: '/go/shop', destination: 'https://www.etsy.com/shop/GigLedgerLoop', permanent: false },
      { source: '/go/listing', destination: 'https://www.etsy.com/listing/4638521611/irregular-income-budget-spreadsheet-for', permanent: false },
      { source: '/go/budget', destination: 'https://www.etsy.com/listing/4638521611/irregular-income-budget-spreadsheet-for', permanent: false },
      { source: '/go/spreadsheet', destination: 'https://www.etsy.com/listing/4638521611/irregular-income-budget-spreadsheet-for', permanent: false },
      { source: '/go/delivery-tracker', destination: 'https://www.etsy.com/listing/4640721006/delivery-driver-income-tracker-2027?utm_source=gigwisetax&utm_medium=site&utm_campaign=delivery-tracker', permanent: false },
      { source: '/go/invoice-tracker', destination: 'https://www.etsy.com/listing/4643993086/freelancer-invoice-tracker-quarterly-tax?utm_source=gigwisetax&utm_medium=site&utm_campaign=invoice-tracker', permanent: false },
      { source: '/go/tax-organizer', destination: 'https://www.etsy.com/listing/4643997210/tax-organizer-spreadsheet-2027-annual-tax-prep?utm_source=gigwisetax&utm_medium=site&utm_campaign=tax-organizer', permanent: false },
      { source: '/go/:slug+', destination: '/', permanent: false },
      // ── /calculators duplicates → platform pages ──
      { source: '/calculators/:platform(doordash|uber|etsy|onlyfans|instacart|airbnb|amazon-flex|lyft|fiverr|upwork|rover)/:state', destination: '/:platform/:state', permanent: true },
      // ── -2026 URL aliases ──
      { source: '/doordash-tax-calculator-2026', destination: '/doordash', permanent: true },
      { source: '/uber-tax-calculator-2026', destination: '/uber', permanent: true },
      { source: '/airbnb-tax-calculator-2026', destination: '/airbnb', permanent: true },
      { source: '/etsy-tax-calculator-2026', destination: '/etsy', permanent: true },
      { source: '/instacart-tax-calculator-2026', destination: '/instacart', permanent: true },
      { source: '/lyft-tax-calculator-2026', destination: '/lyft', permanent: true },
      { source: '/onlyfans-tax-calculator-2026', destination: '/onlyfans', permanent: true },
      { source: '/amazon-flex-tax-calculator-2026', destination: '/amazon-flex', permanent: true },
      // ── blog redirects ──
      { source: '/blog/best-image-compressor-for-mac', destination: '/', permanent: true },
      { source: '/blog/doordash-taxes-2025-guide', destination: '/blog/doordash-taxes-2026', permanent: true },
      { source: '/blog/etsy-seller-tax-deductions-2025', destination: '/blog/etsy-seller-taxes-2026', permanent: true },
      { source: '/blog/1099-deadlines-2025', destination: '/blog/gig-worker-tax-deadlines-2026', permanent: true },
      { source: '/blog/w2-vs-1099-guide-2026', destination: '/blog/1099-vs-w2-taxes-2026', permanent: true },
      { source: '/blog/quarterly-tax-calculator-2026', destination: '/quarterly-tax-calculator-2026', permanent: true },
      // ── /district-of-columbia → /washington-dc (all platforms) ──
      { source: '/onlyfans/district-of-columbia', destination: '/onlyfans/washington-dc', permanent: true },
      { source: '/instacart/district-of-columbia', destination: '/instacart/washington-dc', permanent: true },
      { source: '/doordash/district-of-columbia', destination: '/doordash/washington-dc', permanent: true },
      { source: '/uber/district-of-columbia', destination: '/uber/washington-dc', permanent: true },
      { source: '/lyft/district-of-columbia', destination: '/lyft/washington-dc', permanent: true },
      { source: '/amazon-flex/district-of-columbia', destination: '/amazon-flex/washington-dc', permanent: true },
      { source: '/grubhub/district-of-columbia', destination: '/grubhub/washington-dc', permanent: true },
      { source: '/airbnb/district-of-columbia', destination: '/airbnb/washington-dc', permanent: true },
      { source: '/turo/district-of-columbia', destination: '/turo/washington-dc', permanent: true },
      { source: '/walmart-spark/district-of-columbia', destination: '/walmart-spark/washington-dc', permanent: true },
      { source: '/etsy/district-of-columbia', destination: '/etsy/washington-dc', permanent: true },
      { source: '/shipt/district-of-columbia', destination: '/shipt/washington-dc', permanent: true },
      { source: '/1099-tax-calculator/district-of-columbia', destination: '/1099-tax-calculator/washington-dc', permanent: true },
      { source: '/fiverr/district-of-columbia', destination: '/fiverr/washington-dc', permanent: true },
      { source: '/rover/district-of-columbia', destination: '/rover/washington-dc', permanent: true },
      { source: '/taskrabbit/district-of-columbia', destination: '/taskrabbit/washington-dc', permanent: true },
      // ── compress pages → home ──
      { source: '/compress-to-20kb', destination: '/', permanent: true },
      { source: '/compress-to-50kb', destination: '/', permanent: true },
      { source: '/compress-for-wordpress', destination: '/', permanent: true },
      { source: '/visa-photo-compressor', destination: '/', permanent: true },
      // ── other ──
      { source: '/1099-tax-calculator', destination: '/1099-tax-calculator-2026', permanent: true },
      { source: '/year', destination: '/', permanent: true },
      { source: '/quarterly-reminder', destination: '/deadlines', permanent: true },
    ];
  },
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
      ],
    },
    {
      source: "/_next/static/(.*)",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
      ],
    },
    {
      source: "/favicon.ico",
      headers: [
        { key: "X-Robots-Tag", value: "noindex" },
      ],
    },
    {
      source: "/ai-chat-widget-final.js",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
  ],
};

export default nextConfig;
