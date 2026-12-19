import { SHOP, SHOP_PRODUCTS, type ShopProductKey } from '@/lib/shop'

/** Card for our own Etsy shop. Own products, not third-party advertising. No ratings, reviews or sales claims. */
const CSS = [
  '.gtx-shop{margin:24px 0;padding:18px 20px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(232,184,75,0.35);box-sizing:border-box;width:100%;transition:background .15s,border-color .15s}',
  '.gtx-shop:hover{background:rgba(232,184,75,0.08);border-color:rgba(232,184,75,0.6)}',
  '.gtx-shop-btn{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:46px;padding:10px 16px;border-radius:8px;background:#e8b84b;color:#07111F;font-weight:800;font-size:15px;text-decoration:none;border:2px solid #e8b84b;transition:background .15s,transform .15s}',
  '.gtx-shop-btn:hover{background:#f3c95f;border-color:#f3c95f;transform:translateY(-1px)}',
  '.gtx-shop-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}',
  '@media (min-width:601px){.gtx-shop-btn{width:auto;display:inline-flex}}',
  '@media (max-width:600px){.gtx-shop{padding:14px 12px}}',
].join('')

export default function ShopCTA({ product, page }: { product: ShopProductKey; page: string }) {
  if (!SHOP.enabled) return null
  const p = SHOP_PRODUCTS[product]
  return (
    <aside className="gtx-shop" aria-label="Our spreadsheet shop" data-shop-page={page}>
      <style>{CSS}</style>
      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', color: '#e8b84b', marginBottom: 6 }}>Our own shop: {SHOP.name}</div>
      <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', marginBottom: 6 }}>{p.title}</div>
      <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, marginBottom: 14 }}>{p.blurb}</div>
      <a className="gtx-shop-btn" href={'/go/' + p.slug} target="_blank" rel="nofollow noopener noreferrer">{p.cta} &rarr;</a>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 10 }}>Digital download sold by us on Etsy. Opens Etsy in a new tab.</div>
    </aside>
  )
}
