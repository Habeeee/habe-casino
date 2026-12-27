import { useState } from 'react'
import './BonusesPage.css'
import olympusImage from './assets/gates-of-olympus.jpg'

type Bonus = {
  id: string
  slot: string
  image: string
  stake: number
  spins: number
}

const offers: Bonus[] = [
  { id: 'WELCOME20', slot: 'Gates of Olympus', image: olympusImage, stake: 0.5, spins: 20 },
]

const usd = (amount: number) =>
  amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

export default function BonusesPage() {
  const [code, setCode] = useState('')
  const [available, setAvailable] = useState<Bonus | null>(offers[0])
  const [active, setActive] = useState<Bonus | null>(null)
  const [message, setMessage] = useState('')
  const [expiresAt, setExpiresAt] = useState<number | null>(null)

  const applyCode = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const offer = offers.find((item) => item.id === code.trim().toUpperCase())
    if (!offer) {
      setMessage('Promo code not found.')
      return
    }
    if (active?.id === offer.id) {
      setMessage('This bonus is already active.')
      return
    }
    setAvailable(offer)
    setCode('')
    setMessage('Bonus ready to activate.')
  }

  const activate = () => {
    if (!available) return
    setExpiresAt(Date.now() + 24 * 60 * 60 * 1000)
    setActive(available)
    setAvailable(null)
    setMessage('Bonus activated in preview.')
  }

  const card = (bonus: Bonus, isActive: boolean) => (
    <article className="bonus-card" key={bonus.id}>
      <div className="game-art"><img src={bonus.image} alt={bonus.slot} /><div className="game-art-gradient" /></div>
      <div className="bonus-card-content">
      <span className="bonus-status">{isActive ? 'Active' : 'Available'}</span>
      <h2>{bonus.slot}</h2>
      <dl className="bonus-details">
        <div><dt>Stake per spin</dt><dd>{usd(bonus.stake)}</dd></div>
        <div><dt>{isActive ? 'Spins remaining' : 'Free spins'}</dt><dd>{bonus.spins}</dd></div>
      </dl>
      {isActive && expiresAt && <p className="bonus-expiry">Expires {new Date(expiresAt).toLocaleString()}</p>}
      {!isActive && <button type="button" onClick={activate}>Activate bonus</button>}
      </div>
    </article>
  )

  return (
    <section className="bonuses-page">
      <header>

        <h1>Bonuses</h1>
        <p>Enter a promo code or activate an available bonus.</p>
      </header>
      <form className="bonus-promo" onSubmit={applyCode}>
        <label htmlFor="bonus-code">Promo code</label>
        <div>
          <input id="bonus-code" value={code} onChange={(event) => setCode(event.target.value)}
            placeholder="Enter promo code" autoComplete="off" required />
          <button type="submit" disabled={!code.trim()}>Apply code</button>
        </div>
      </form>
      {message && <p role="status" className="bonus-message">{message}</p>}
      <h2 className="bonus-section-title">Available bonus</h2>
      {available ? card(available, false) : <p>No bonuses available.</p>}
      <h2 className="bonus-section-title">Active bonus</h2>
      {active ? card(active, true) : <p>No active bonus yet.</p>}
      <p className="bonus-demo-note">Bonus service not connected · No real spins or transactions.</p>
    </section>
  )
}
