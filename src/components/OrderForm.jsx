import { useState } from 'react'
import { PACKAGES, GOOGLE_FORM, BRAND, PRODUCT } from '../config'
import { money, waLink } from '../lib'
import { WhatsAppIcon } from './Icons'

const STATES = ['Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT Abuja','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara']

const empty = { name: '', phone: '', phone2: '', package: 'duo', state: '', address: '' }

export default function OrderForm({ selected, onSelect }) {
  const [f, setF] = useState({ ...empty, package: selected || 'duo' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const pkgId = selected || f.package
  const pkg = PACKAGES.find((p) => p.id === pkgId) || PACKAGES[0]

  const set = (k) => (e) => {
    const v = e.target.value
    setF((s) => ({ ...s, [k]: v }))
    if (k === 'package') onSelect?.(v)
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Tell us your name'
    if (f.phone.replace(/\D/g, '').length < 10) er.phone = 'Enter a valid phone number'
    if (!f.state) er.state = 'Pick your state'
    if (f.address.trim().length < 8) er.address = 'Full address helps us deliver fast'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const pkgText = `${pkg.label}: ${pkg.bottles} bottle${pkg.bottles > 1 ? 's' : ''} (${money(pkg.price)})`

    // 1) Log to Google Form silently (fire-and-forget, no backend needed)
    if (GOOGLE_FORM.FORM_ACTION) {
      const g = GOOGLE_FORM.fields
      const body = new URLSearchParams({
        [g.name]: f.name, [g.phone]: f.phone, [g.phone2]: f.phone2,
        [g.package]: pkgText, [g.state]: f.state, [g.address]: f.address,
      })
      fetch(GOOGLE_FORM.FORM_ACTION, { method: 'POST', mode: 'no-cors', body, keepalive: true }).catch(() => {})
    }

    // 2) Hand the customer over to WhatsApp with the order pre-typed
    const msg =
      `🔥 *NEW ORDER: ${BRAND} ${PRODUCT}*\n\n` +
      `*Name:* ${f.name}\n*Phone:* ${f.phone}\n` +
      (f.phone2 ? `*Backup:* ${f.phone2}\n` : '') +
      `*Package:* ${pkgText}\n*State:* ${f.state}\n*Address:* ${f.address}\n\n` +
      `Please confirm my order and send payment details.`
    setSent(true)
    window.location.href = waLink(msg)
  }

  if (sent) {
    return (
      <div className="form-card done">
        <div className="done-mark">✓</div>
        <h3>Order received, boss.</h3>
        <p>We're opening WhatsApp so you can send your order. If it didn't open, tap below.</p>
        <a className="btn btn-wa" href={waLink(`Hello ${BRAND}, I just placed an order for ${pkg.label} (${money(pkg.price)}). Name: ${f.name}.`)}>
          <WhatsAppIcon /> Open WhatsApp
        </a>
      </div>
    )
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      <div className="form-total">
        <span>Your order</span>
        <strong>{pkg.label}: {money(pkg.price)}</strong>
      </div>

      <div className="pkg-pills" role="radiogroup" aria-label="Choose a package">
        {PACKAGES.map((p) => (
          <label key={p.id} className={`pill ${pkgId === p.id ? 'on' : ''}`}>
            <input type="radio" name="package" value={p.id} checked={pkgId === p.id} onChange={set('package')} />
            <b>{p.bottles}×</b> {money(p.price)}
          </label>
        ))}
      </div>

      <Field label="Full name" error={errors.name}>
        <input value={f.name} onChange={set('name')} placeholder="e.g. Chinedu Okafor" autoComplete="name" />
      </Field>
      <div className="row2">
        <Field label="Phone (WhatsApp)" error={errors.phone}>
          <input value={f.phone} onChange={set('phone')} placeholder="0803 000 0000" inputMode="tel" autoComplete="tel" />
        </Field>
        <Field label="Backup phone (optional)">
          <input value={f.phone2} onChange={set('phone2')} placeholder="Another number" inputMode="tel" />
        </Field>
      </div>
      <Field label="State" error={errors.state}>
        <select value={f.state} onChange={set('state')}>
          <option value="">Select your state</option>
          {STATES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Delivery address" error={errors.address}>
        <textarea rows="3" value={f.address} onChange={set('address')} placeholder="House number, street, area, nearest landmark" autoComplete="street-address" />
      </Field>

      <button className="btn btn-gold btn-block" type="submit">
        Place my order <span aria-hidden="true">→</span>
      </button>
      <p className="form-fine">⚡ We confirm your order and payment details on WhatsApp. Fast delivery in plain, unbranded packaging.</p>
    </form>
  )
}

function Field({ label, error, children }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span>{label}</span>
      {children}
      {error && <em>{error}</em>}
    </label>
  )
}
