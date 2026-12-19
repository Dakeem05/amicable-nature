import { useEffect, useState } from 'react'
import { store } from '../lib'

export default function AgeGate() {
  const [open, setOpen] = useState(() => store.get('an_age_ok') !== '1')
  const [denied, setDenied] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  const yes = () => { store.set('an_age_ok', '1'); setOpen(false) }

  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div className="gate-card">
        <div className="gate-badge">18+</div>
        {denied ? (
          <>
            <h2 id="gate-title">Come back when you're grown.</h2>
            <p>This page is for adult men only.</p>
          </>
        ) : (
          <>
            <h2 id="gate-title">Men only. Grown men.</h2>
            <p>This page talks openly about male performance, stamina and what happens behind closed doors. Are you 18 or older?</p>
            <div className="gate-actions">
              <button className="btn btn-gold" onClick={yes}>Yes, I'm 18+</button>
              <button className="btn btn-ghost" onClick={() => setDenied(true)}>No</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
