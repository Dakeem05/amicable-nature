import { WHATSAPP_NUMBER, CURRENCY, BRAND, PRODUCT } from './config'

export const money = (n) => `${CURRENCY}${n.toLocaleString('en-NG')}`

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export const waDefault = waLink(
  `Hello ${BRAND}, I want to order ${PRODUCT}. Please send me the details.`
)

export const waPackage = (pkg) =>
  waLink(
    `Hello ${BRAND} 👋\nI want the *${pkg.label}* package: ${pkg.bottles} bottle${pkg.bottles > 1 ? 's' : ''} of ${PRODUCT} for ${money(pkg.price)}.\nPlease confirm delivery to my location.`
  )

export const store = {
  get(k) { try { return sessionStorage.getItem(k) } catch { return null } },
  set(k, v) { try { sessionStorage.setItem(k, v) } catch { /* private mode */ } },
}
