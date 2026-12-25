import { useEffect, useState } from 'react'
import { BRAND, PRODUCT, PACKAGES, REVIEWS, REVIEW_SCREENSHOTS } from './config'
import { money, waDefault, waPackage } from './lib'
// import AgeGate from './components/AgeGate'
import Media from './components/Media'
import Carousel from './components/Carousel'
import OrderForm from './components/OrderForm'
import { WhatsAppIcon, Check, Cross, Bolt, Flame, Shield, Crown, Leaf, Heart } from './components/Icons'

const STRUGGLES = [
  'Tired before the night even starts',
  'Finishing before she does',
  'Morning wood? What morning wood?',
  'Low drive, low energy, low mood',
  'Making excuses instead of making moves',
  'Feeling older than your age',
]

const BENEFITS = [
  { icon: <Flame />, title: 'Rekindle the fire', text: 'Made to help wake up your drive so you want it as much as she does.' },
  { icon: <Bolt />, title: 'Stamina for rounds', text: 'Formulated to support energy and endurance, so the night ends when you say so.' },
  { icon: <Heart />, title: 'Healthy blood flow', text: 'A traditional blend of herbs men have trusted for circulation and firmness.' },
  { icon: <Crown />, title: 'Confidence back', text: 'Walk in like you own the room. Because tonight, you do.' },
  { icon: <Leaf />, title: '100% herbal mixture', text: 'A natural syrup. Not a synthetic blue pill.' },
  { icon: <Shield />, title: 'Discreet & private', text: 'Plain packaging. Nobody knows what is inside but you.' },
]

const COMPARE = [
  ['Natural herbal mixture', 'Harsh synthetic pills'],
  ['Fast delivery to your door', 'Slow delivery, weeks of waiting'],
  ['Plain, unbranded delivery', 'Embarrassing packaging'],
  ['Real person on WhatsApp', 'No one to answer your questions'],
  ['Delivered nationwide', 'Only in big cities'],
]

const FAQ = [
  ['How fast is delivery?', 'Most orders arrive within 1–3 days in Lagos and major cities, and 2–5 days elsewhere in Nigeria. We confirm your timeline on WhatsApp.'],
  ['How do I pay?', 'After you order, we confirm everything on WhatsApp and send you our payment details. Once payment is confirmed, your order goes out fast.'],
  ['Will anyone know what I ordered?', 'No. It comes in plain packaging with nothing on the outside about what is inside.'],
  ['How do I take it?', 'Shake well and follow the directions printed on the pack. Do not take more than the stated amount.'],
  ['Who should NOT take it?', 'Anyone under 18. If you have a heart condition or high blood pressure, or you take any regular medication, speak to your doctor before using any herbal product.'],
  ['How many bottles should I get?', 'One bottle to try it. Most men go for 2 or 3 so they can use it consistently without running out.'],
]

const TICKER = ['Fast delivery', 'Nationwide delivery', 'Discreet packaging', 'Herbal mixture', 'Adults 18+ only']

export default function App() {
  const [pkg, setPkg] = useState('duo')
  const [openFaq, setOpenFaq] = useState(0)

  // Reveal-on-scroll
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } })
    }, { threshold: 0.12 })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])

  const choose = (id) => {
    setPkg(id)
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* <AgeGate /> */}

      {/* Ticker */}
      <div className="ticker" aria-label="Key benefits">
        <div className="ticker-track">
          {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>{t}<i>◆</i></span>
          ))}
        </div>
      </div>

      {/* Nav */}
      <header className="nav">
        <a href="#top" className="logo" aria-label={BRAND}>
          <span className="logo-mark">A</span>
          <span className="logo-text">Amicable<b>Nature</b></span>
        </a>
        <a className="btn btn-wa btn-sm" href={waDefault} target="_blank" rel="noopener">
          <WhatsAppIcon /> <span className="hide-xs">Chat to order</span><span className="show-xs">Order</span>
        </a>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="dot" /> For grown men only · 18+</p>
              <h1>
                <span>Stand taller.</span>
                <span>Last longer.</span>
                <span className="gold">Own the night.</span>
              </h1>
              <p className="lead">
                <b>{PRODUCT}</b> is a bold herbal mixture made for men who refuse to be average,{' '}
                <em>especially in the other room.</em>
              </p>
              <div className="cta-row">
                <a className="btn btn-gold btn-lg" href="#pricing">Get yours now <span aria-hidden="true">→</span></a>
                <a className="btn btn-wa btn-lg" href={waDefault} target="_blank" rel="noopener"><WhatsAppIcon /> Order on WhatsApp</a>
              </div>
              <ul className="chips">
                <li><Check /> Fast delivery</li>
                <li><Check /> Nationwide</li>
                <li><Check /> Discreet box</li>
              </ul>
            </div>

            <div className="hero-visual">
              <div className="glow" aria-hidden="true" />
              <div className="ring" aria-hidden="true" />
              <img src="/product.png" alt={`${PRODUCT} herbal syrup, box and bottle`} className="product" width="705" height="717" />
              <div className="stamp" aria-hidden="true"><span>100%</span>Herbal</div>
              <div className="price-flag">
                <small>From</small>
                <strong>{money(PACKAGES[0].price)}</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee words */}
        <div className="band-wrap"><div className="band" aria-hidden="true">
          <div className="band-track">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i}>STAMINA <i>✦</i> DRIVE <i>✦</i> ENERGY <i>✦</i> POWER <i>✦</i> CONFIDENCE <i>✦</i> ENDURANCE <i>✦</i> </span>
            ))}
          </div>
        </div></div>

        {/* CAROUSEL 1 */}
        <section className="section gallery">
          <div className="wrap">
            <Carousel id="carousel1" ratio="4 / 5" />
          </div>
        </section>

        {/* PROBLEM */}
        <section className="section problem">
          <div className="wrap narrow">
            <p className="kicker reveal">Man to man</p>
            <h2 className="reveal">Let's be honest. <span className="red">Something's not the same.</span></h2>
            <p className="sub reveal">A lot of men are quietly dealing with this, and nobody talks about it:</p>
            <ul className="struggles">
              {STRUGGLES.map((s, i) => (
                <li key={s} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}><Cross /> {s}</li>
              ))}
            </ul>
            <blockquote className="reveal">
              She won't say it. <span className="gold">But she notices.</span><br />
              And deep down, <span className="gold">so do you.</span>
            </blockquote>
            <Media id="picture1" ratio="4 / 3" className="mt" />
          </div>
        </section>

        {/* INTRO + BENEFITS */}
        <section className="section benefits">
          <div className="wrap">
            <div className="split">
              <div className="reveal">
                <p className="kicker">Introducing</p>
                <h2 className="mega"><small>Happy Family</small>Man Power<span>by {BRAND}</span></h2>
              </div>
              <p className="sub reveal">
                A natural herbal syrup made with herbs that generations of African men have relied on.
                No gimmicks. No synthetic pills. Just the old ways, in a bottle, for the modern man.
              </p>
            </div>
            <Media id="video1" ratio="16 / 9" className="mb" />
            <div className="grid3">
              {BENEFITS.map((b, i) => (
                <article key={b.title} className="card reveal" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                  <div className="card-icon">{b.icon}</div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              ))}
            </div>
            <div className="duo">
              <Media id="picture2" ratio="4 / 5" />
              <Media id="picture3" ratio="4 / 5" />
            </div>
            <div className="center">
              <a className="btn btn-gold btn-lg" href="#pricing">I'm ready. Show me prices <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        {/* STEPS */}
        <section className="section steps">
          <div className="wrap">
            <p className="kicker center reveal">Simple as 1-2-3-4</p>
            <h2 className="center reveal">From order to <span className="gold">"again?"</span></h2>
            <ol className="steps-row">
              {[
                ['Order', 'Fill the form or tap WhatsApp. Takes 30 seconds.'],
                ['Confirm', 'We confirm your order and payment details on WhatsApp.'],
                ['Receive', 'Fast delivery to your door in a plain package.'],
                ['Perform', 'Take as directed on the pack. Let her be the judge.'],
              ].map(([t, d], i) => (
                <li key={t} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="num">0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CAROUSEL 2 */}
        <section className="section gallery">
          <div className="wrap">
            <Carousel id="carousel2" ratio="1 / 1" />
          </div>
        </section>

        {/* VIDEO 2 */}
        <section className="section watch">
          <div className="wrap center">
            <p className="kicker reveal">Watch</p>
            <h2 className="reveal">See it <span className="gold">for yourself.</span></h2>
            <Media id="video2" ratio="9 / 16" className="vertical" />
          </div>
        </section>

        {/* COMPARE */}
        <section className="section compare">
          <div className="wrap narrow">
            <h2 className="center reveal">Real men <span className="gold">choose right.</span></h2>
            <div className="table reveal" role="table">
              <div className="t-head" role="row">
                <span role="columnheader" className="t-us">{BRAND}</span>
                <span role="columnheader" className="t-them">The others</span>
              </div>
              {COMPARE.map(([us, them]) => (
                <div className="t-row" role="row" key={us}>
                  <span role="cell" className="t-us"><Check /> {us}</span>
                  <span role="cell" className="t-them"><Cross /> {them}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS (only shows when real reviews are added in config.js) */}
        {(REVIEWS.length > 0 || REVIEW_SCREENSHOTS.length > 0) && (
          <section className="section reviews">
            <div className="wrap">
              <h2 className="center reveal">What the men are saying</h2>
              {REVIEW_SCREENSHOTS.length > 0 && (
                <div className="shots">
                  {REVIEW_SCREENSHOTS.map((s) => <img key={s} src={s} alt="Customer WhatsApp feedback" loading="lazy" className="reveal" />)}
                </div>
              )}
              {REVIEWS.length > 0 && (
                <div className="grid3">
                  {REVIEWS.map((r) => (
                    <figure key={r.name} className="card quote reveal">
                      <blockquote>“{r.text}”</blockquote>
                      <figcaption>{r.name}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* PICTURE 5 */}
        <div className="wrap narrow"><Media id="picture5" ratio="16 / 9" className="mb" /></div>

        {/* PRICING */}
        <section className="section pricing" id="pricing">
          <div className="wrap">
            <p className="kicker center reveal">Pick your power level</p>
            <h2 className="center reveal">Choose your <span className="gold">package</span></h2>
            <div className="prices">
              {PACKAGES.map((p, i) => (
                <article key={p.id} className={`price reveal ${p.id === 'duo' ? 'hot' : ''}`} style={{ transitionDelay: `${i * 80}ms` }}>
                  {p.tag && <span className="ribbon">{p.tag}</span>}
                  <h3>{p.label}</h3>
                  <div className="bottles" aria-hidden="true">
                    {Array.from({ length: p.bottles }).map((_, k) => <img key={k} src="/bottle.png" alt="" className="btl" width="240" height="553" loading="lazy" />)}
                  </div>
                  <p className="amount">{money(p.price)}</p>
                  <p className="note">{p.note}</p>
                  {p.save ? <p className="save">You save {money(p.save)}</p> : <p className="save muted">Try it out</p>}
                  <button className="btn btn-gold btn-block" onClick={() => choose(p.id)}>Order this</button>
                  <a className="wa-link" href={waPackage(p)} target="_blank" rel="noopener"><WhatsAppIcon width="16" height="16" /> or order on WhatsApp</a>
                </article>
              ))}
            </div>
            <p className="center fine reveal">Need more than 3 bottles? <a href={waDefault} target="_blank" rel="noopener">Talk to us on WhatsApp</a> for bulk pricing.</p>
          </div>
        </section>

        {/* ORDER */}
        <section className="section order" id="order">
          <div className="wrap order-grid">
            <div className="order-copy reveal">
              <p className="kicker">Last step</p>
              <h2>Place your order. <span className="gold">Delivered fast.</span></h2>
              <p className="sub">Fill this in, and WhatsApp opens with your order ready to send. We confirm and dispatch the same day.</p>
              <ul className="ticks">
                <li><Check /> Fast delivery</li>
                <li><Check /> Plain, unbranded package</li>
                <li><Check /> Delivery anywhere in Nigeria</li>
                <li><Check /> Real human support on WhatsApp</li>
              </ul>
            </div>
            <div className="reveal">
              <OrderForm key={pkg} selected={pkg} onSelect={setPkg} />
            </div>
          </div>
        </section>

        {/* CAROUSEL 3 */}
        <section className="section gallery">
          <div className="wrap">
            <Carousel id="carousel3" ratio="3 / 4" />
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq">
          <div className="wrap narrow">
            <h2 className="center reveal">Questions men ask</h2>
            <div className="faq-list">
              {FAQ.map(([q, a], i) => (
                <div key={q} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
                  <button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                    {q}<span aria-hidden="true">+</span>
                  </button>
                  <div className="faq-a"><p>{a}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        {/* PICTURE 6 */}
        <div className="wrap narrow"><Media id="picture6" ratio="4 / 3" className="mb" /></div>

        <section className="final">
          <div className="wrap">
            <Media id="picture4" ratio="21 / 9" className="mb banner" />
          </div>
          <div className="wrap center">
            <h2>She deserves <span className="gold">the full man.</span></h2>
            <p className="sub">Stop wondering. Start performing.</p>
            <div className="cta-row center-row">
              <a className="btn btn-gold btn-lg" href="#pricing">Order now <span aria-hidden="true">→</span></a>
              <a className="btn btn-wa btn-lg" href={waDefault} target="_blank" rel="noopener"><WhatsAppIcon /> WhatsApp us</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="logo"><span className="logo-mark">A</span><span className="logo-text">Amicable<b>Nature</b></span></div>
          <p>
            <b>Adults 18+ only.</b> {PRODUCT} is a herbal food supplement. These statements have not been evaluated by NAFDAC or any
            regulatory authority, and this product is not intended to diagnose, treat, cure or prevent any disease. Results vary
            from person to person. If you have a heart condition or high blood pressure, take prescription medication, or have any
            medical condition, consult a doctor before use. Do not exceed the stated dose.
          </p>
          <p className="copy">© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a className="fab" href={waDefault} target="_blank" rel="noopener" aria-label="Order on WhatsApp">
        <WhatsAppIcon width="30" height="30" />
      </a>
    </>
  )
}
