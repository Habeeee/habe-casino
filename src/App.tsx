import { useState } from 'react'
import {
  Home,
  Gamepad2,
  Gift,
  Crown,
  UserRound,
  Settings,
  Menu,
  X,
  ChevronDown,
  Plus,
  ArrowRight,
  Wallet,
  Sparkles,
  ShieldCheck,
  Headphones,
  Star,
  Gem,
  Award,
  LockKeyhole,
  Users,
  Copy,
  TrendingUp,
  ArrowDownLeft,
  Check,
} from 'lucide-react'

import './App.css'

const games = [
  { name: 'Sweet Bonanza', category: 'SLOTS', image: '/games/sweet-bonanza.jpg' },
  { name: 'Gates of Olympus', category: 'SLOTS', image: '/games/gates-of-olympus.jpg' },
  { name: 'The Dog House', category: 'SLOTS', image: '/games/the-dog-house.jpg' },
  { name: 'Plinko', category: 'ARCADE', image: '/games/plinko.jpg' },
]

const navigation = [
  { name: 'Home', icon: Home },
  { name: 'Games', icon: Gamepad2 },
  { name: 'Bonuses', icon: Gift },
  { name: 'VIP Club', icon: Crown },
  { name: 'Referral', icon: Users },
]

const accountNavigation = [
  { name: 'Profile', icon: UserRound },
  { name: 'Settings', icon: Settings },
]

const vipLevels = [
  {
    name: 'Bronze',
    points: '0–999',
    description: 'Your VIP journey starts here',
    icon: ShieldCheck,
    status: 'CURRENT LEVEL',
  },
  {
    name: 'Silver',
    points: '1,000–4,999',
    description: 'Unlock a new level of rewards',
    icon: Star,
    status: 'LOCKED',
  },
  {
    name: 'Gold',
    points: '5,000–14,999',
    description: 'Enjoy exclusive VIP privileges',
    icon: Award,
    status: 'LOCKED',
  },
  {
    name: 'Platinum',
    points: '15,000+',
    description: 'The ultimate VIP experience',
    icon: Gem,
    status: 'LOCKED',
  },
]

type Currency = 'BTC' | 'ETH' | 'SOL' | 'USDT' | 'XRP'

const currencyOptions: {
  code: Currency
  name: string
}[] = [
  { code: 'BTC', name: 'Bitcoin' },
  { code: 'ETH', name: 'Ethereum' },
  { code: 'SOL', name: 'Solana' },
  { code: 'USDT', name: 'Tether' },
  { code: 'XRP', name: 'XRP' },
]

const cryptoIcons: Record<Currency, string> = {
  BTC: 'https://assets.coincap.io/assets/icons/btc@2x.png',
  ETH: 'https://assets.coincap.io/assets/icons/eth@2x.png',
  SOL: 'https://assets.coincap.io/assets/icons/sol@2x.png',
  USDT: 'https://assets.coincap.io/assets/icons/usdt@2x.png',
  XRP: 'https://assets.coincap.io/assets/icons/xrp@2x.png',
}

function CryptoIcon({
  currency,
  size = 22,
}: {
  currency: Currency
  size?: number
}) {
  return (
    <img
      src={cryptoIcons[currency]}
      alt={currency}
      width={size}
      height={size}
      loading="lazy"
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        borderRadius: '50%',
        flexShrink: 0,
        display: 'inline-block',
      }}
    />
  )
}

function formatUsd(amount: number) {
  return '$' + amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 8,
  })
}

function VipClub() {
  return (
    <div className="vip-page">
      <div className="vip-heading">
        <div>
          <span className="section-subtitle">EXCLUSIVE EXPERIENCE</span>
          <h1>VIP Club</h1>
          <p>More rewards. More privileges. More excitement.</p>
        </div>
        <div className="vip-heading-icon">
          <Crown size={30} />
        </div>
      </div>

      <section className="vip-member-card">
        <div className="vip-member-top">
          <div>
            <span className="vip-card-label">YOUR MEMBERSHIP</span>
            <h2>Bronze Member</h2>
            <p>Welcome to the HABE CASINO VIP Club</p>
          </div>
          <div className="vip-crown">
            <Crown size={35} />
          </div>
        </div>

        <div className="vip-progress-info">
          <span>Progress to Silver</span>
          <strong>0%</strong>
        </div>
        <div className="vip-progress-track">
          <div className="vip-progress-fill" />
        </div>
        <div className="vip-progress-footer">
          <span>0 VIP points</span>
          <span>1,000 points needed</span>
        </div>
        <div className="vip-demo-note">
          VIP levels and progress are currently a preview.
        </div>
      </section>

      <section className="vip-levels-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">YOUR JOURNEY</span>
            <h2>VIP Levels</h2>
          </div>
        </div>

        <div className="vip-levels">
          {vipLevels.map((level, index) => {
            const Icon = level.icon
            const isCurrent = index === 0

            return (
              <div
                className={`vip-level-card ${isCurrent ? 'current' : 'locked'}`}
                key={level.name}
              >
                <div className="vip-level-top">
                  <div className="vip-level-icon">
                    <Icon size={25} />
                  </div>
                  {isCurrent ? (
                    <span className="vip-level-status">{level.status}</span>
                  ) : (
                    <LockKeyhole size={16} className="vip-lock" />
                  )}
                </div>
                <h3>{level.name}</h3>
                <p>{level.description}</p>
                <div className="vip-level-points">
                  {level.points} <span>VIP points</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="vip-benefits-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">SPECIAL PRIVILEGES</span>
            <h2>VIP Benefits</h2>
          </div>
        </div>

        <div className="vip-benefits">
          <div className="vip-benefit-card">
            <div className="vip-benefit-icon"><Gift size={22} /></div>
            <div>
              <h3>Exclusive Bonuses</h3>
              <p>Special rewards for VIP members.</p>
            </div>
          </div>
          <div className="vip-benefit-card">
            <div className="vip-benefit-icon"><Headphones size={22} /></div>
            <div>
              <h3>Priority Support</h3>
              <p>Get dedicated assistance.</p>
            </div>
          </div>
          <div className="vip-benefit-card">
            <div className="vip-benefit-icon"><Crown size={22} /></div>
            <div>
              <h3>VIP Rewards</h3>
              <p>Access special member rewards.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function ReferralPage({
  referralBalances,
  onTransfer,
  showNotice,
}: {
  referralBalances: Record<Currency, number>
  onTransfer: (currency: Currency) => void
  showNotice: (message: string) => void
}) {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('USDT')
  const [copied, setCopied] = useState(false)

  const referralLink = 'https://t.me/HABE_BOT?start=ref_demo123'
  const currentBalance = referralBalances[selectedCurrency]

  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink)
      setCopied(true)
      showNotice('Referral link copied')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      showNotice('Could not copy the link')
    }
  }

  return (
    <div className="referral-page">
      <div className="referral-heading">
        <div>
          <span className="section-subtitle">HABE CASINO REWARDS</span>
          <h1>Referral Program</h1>
          <p>Invite friends and earn 1% from their deposits.</p>
        </div>
        <div className="referral-heading-icon">
          <Users size={29} />
        </div>
      </div>

      <section className="referral-hero-card">
        <div className="referral-hero-content">
          <span className="referral-card-label">YOUR REFERRAL REWARD</span>
          <h2>Earn <span>1%</span></h2>
          <p>
            Receive 1% of confirmed deposits made by users invited
            through your referral link.
          </p>
        </div>
        <div className="referral-percent-icon">
          <TrendingUp size={34} />
        </div>
      </section>

      <div className="referral-stats">
        <div className="referral-stat-card">
          <div className="referral-stat-icon"><Users size={20} /></div>
          <span>INVITED FRIENDS</span>
          <strong>24</strong>
          <small>Demo statistics</small>
        </div>
        <div className="referral-stat-card">
          <div className="referral-stat-icon"><TrendingUp size={20} /></div>
          <span>TOTAL EARNED</span>
          <strong className="referral-total-earned">
            <CryptoIcon currency="USDT" size={20} />
            <span>$125.00</span>
          </strong>
          <small>USD equivalent · Demo</small>
        </div>
      </div>

      <section className="referral-wallet-card">
        <div className="referral-section-heading">
          <div>
            <span className="section-subtitle">YOUR EARNINGS</span>
            <h2>Referral Balance</h2>
          </div>
          <div className="referral-wallet-icon"><Wallet size={22} /></div>
        </div>

        <div className="referral-currency-select">
          <label htmlFor="referral-currency">Select currency</label>
          <select
            id="referral-currency"
            value={selectedCurrency}
            onChange={(event) =>
              setSelectedCurrency(event.target.value as Currency)
            }
          >
            {currencyOptions.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.name} ({currency.code})
              </option>
            ))}
          </select>
        </div>

        <div className="referral-balance-amount">
          <CryptoIcon currency={selectedCurrency} size={29} />
          <strong>{formatUsd(currentBalance)}</strong>
        </div>

        <p className="referral-wallet-description">
          Your referral earnings are stored separately from your main balance.
        </p>

        <button
          className="referral-transfer-button"
          onClick={() => onTransfer(selectedCurrency)}
          disabled={currentBalance <= 0}
        >
          <ArrowDownLeft size={18} />
          Transfer to Main Balance
        </button>

        <div className="referral-demo-note">
          <ShieldCheck size={15} />
          Demonstration mode · No real transactions
        </div>
      </section>

      <section className="referral-link-card">
        <div className="referral-section-heading">
          <div>
            <span className="section-subtitle">INVITE YOUR FRIENDS</span>
            <h2>Your Referral Link</h2>
          </div>
        </div>

        <div className="referral-link-box">
          <span>{referralLink}</span>
          <button onClick={copyReferralLink} aria-label="Copy referral link">
            {copied ? <Check size={19} /> : <Copy size={19} />}
          </button>
        </div>

        <p className="referral-link-description">
          This is a demonstration link. A personal Telegram referral link
          will be connected when the backend is ready.
        </p>
      </section>

      <section className="referral-rules-card">
        <div className="referral-section-heading">
          <div>
            <span className="section-subtitle">HOW IT WORKS</span>
            <h2>Referral Rewards</h2>
          </div>
        </div>

        <div className="referral-rule">
          <span className="referral-rule-number">01</span>
          <div>
            <h3>Invite a friend</h3>
            <p>Share your referral link.</p>
          </div>
        </div>
        <div className="referral-rule">
          <span className="referral-rule-number">02</span>
          <div>
            <h3>Friend makes a deposit</h3>
            <p>A confirmed deposit is recorded on their account.</p>
          </div>
        </div>
        <div className="referral-rule">
          <span className="referral-rule-number">03</span>
          <div>
            <h3>Receive 1% reward</h3>
            <p>The reward is credited to your separate referral balance.</p>
          </div>
        </div>
      </section>

      <div className="referral-footer-note">
        All figures and referral activity shown here are demonstration data.
      </div>
    </div>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Home')
  const [activeGame, setActiveGame] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('USDT')
  const [walletOpen, setWalletOpen] = useState(false)

  const [mainBalances, setMainBalances] = useState<Record<Currency, number>>({
    BTC: 0.0025,
    ETH: 0.15,
    SOL: 12.5,
    USDT: 10000,
    XRP: 100,
  })

  const [referralBalances, setReferralBalances] = useState<Record<Currency, number>>({
    BTC: 0.0002,
    ETH: 0.01,
    SOL: 1.5,
    USDT: 125,
    XRP: 3,
  })

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2500)
  }

  const selectPage = (page: string) => {
    setActivePage(page)
    setMobileMenuOpen(false)
    setWalletOpen(false)

    if (page === 'Home' || page === 'VIP Club' || page === 'Referral') {
      setNotice('')
    } else {
      showNotice(`${page} — раздел находится в разработке`)
    }
  }

  const transferReferralBalance = (currency: Currency) => {
    const amount = referralBalances[currency]

    if (amount <= 0) {
      showNotice('Нет средств для перевода')
      return
    }

    setMainBalances((previous) => ({
      ...previous,
      [currency]: previous[currency] + amount,
    }))

    setReferralBalances((previous) => ({
      ...previous,
      [currency]: 0,
    }))

    showNotice(
      `${formatUsd(amount)} переведено на основной баланс (демо)`
    )
  }

  const renderNavigation = (
    items: { name: string; icon: typeof Home }[],
  ) => (
    <>
      {items.map(({ name, icon: Icon }) => (
        <button
          key={name}
          className={`nav-link ${activePage === name ? 'active' : ''}`}
          onClick={() => selectPage(name)}
        >
          <Icon size={19} strokeWidth={1.8} />
          <span>{name}</span>
        </button>
      ))}
    </>
  )

  const isVipPage = activePage === 'VIP Club'
  const isReferralPage = activePage === 'Referral'

  return (
    <div className="casino">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">H</div>
          <div className="brand-text">
            HABE<span>CASINO</span>
          </div>
        </div>

        <div className="sidebar-content">
          <p className="menu-label">MENU</p>
          <nav className="side-menu">{renderNavigation(navigation)}</nav>
          <div className="menu-divider" />
          <p className="menu-label">ACCOUNT</p>
          <nav className="side-menu">{renderNavigation(accountNavigation)}</nav>
        </div>

        <div className="sidebar-footer">
          <Sparkles size={15} />
          <span>HABE CASINO © 2026</span>
        </div>
      </aside>

      {mobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)}>
          <aside
            className="mobile-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-header">
              <div className="brand">
                <div className="brand-logo">H</div>
                <div className="brand-text">
                  HABE<span>CASINO</span>
                </div>
              </div>
              <button
                className="icon-button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            <p className="menu-label">MENU</p>
            <nav className="side-menu">{renderNavigation(navigation)}</nav>
            <div className="menu-divider" />
            <p className="menu-label">ACCOUNT</p>
            <nav className="side-menu">{renderNavigation(accountNavigation)}</nav>
          </aside>
        </div>
      )}

      <div className="content">
        <header className="header">
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={23} />
          </button>

          <div className="mobile-brand">
            HABE<span>CASINO</span>
          </div>

          <div className="header-actions">
            <button
              className="header-vip-link"
              onClick={() => selectPage('VIP Club')}
            >
              <Crown size={17} />
              <span>Bronze</span>
            </button>

            <div className="wallet-selector-wrap">
              <button
                className="balance-pill"
                onClick={() => setWalletOpen(!walletOpen)}
                aria-expanded={walletOpen}
              >
                <CryptoIcon currency={selectedCurrency} size={21} />
                <strong>{formatUsd(mainBalances[selectedCurrency])}</strong>
                <span className="currency">{selectedCurrency}</span>
                <ChevronDown size={15} className="balance-arrow" />
              </button>

              {walletOpen && (
                <div className="wallet-dropdown">
                  <div className="wallet-dropdown-heading">
                    <span>MY WALLETS</span>
                    <button
                      onClick={() => setWalletOpen(false)}
                      aria-label="Close wallets"
                    >
                      <X size={17} />
                    </button>
                  </div>

                  {currencyOptions.map((currency) => (
                    <button
                      key={currency.code}
                      className={`wallet-option ${
                        selectedCurrency === currency.code ? 'active' : ''
                      }`}
                      onClick={() => {
                        setSelectedCurrency(currency.code)
                        setWalletOpen(false)
                      }}
                    >
                      <CryptoIcon currency={currency.code} size={25} />
                      <span className="wallet-option-info">
                        <strong>{currency.code}</strong>
                        <small>{currency.name}</small>
                      </span>
                      <span className="wallet-option-amount">
                        {formatUsd(mainBalances[currency.code])}
                      </span>
                    </button>
                  ))}

                  <div className="wallet-dropdown-footer">
                    Demo balances · Virtual funds
                  </div>
                </div>
              )}
            </div>

            <button
              className="add-coins"
              aria-label="Add balance"
              onClick={() => showNotice('Пополнение пока недоступно')}
            >
              <Plus size={21} />
            </button>

            <button
              className="profile-button"
              aria-label="Profile"
              onClick={() => selectPage('Profile')}
            >
              <UserRound size={20} />
            </button>
          </div>
        </header>

        <main className="main">
          {activeGame === 'Gates of Olympus' ? (
            <section className="slot-page">
              <div className="slot-heading">
                <button
                  className="slot-back-button"
                  onClick={() => setActiveGame(null)}
                >
                  ← Back to Games
                </button>
                <span className="section-subtitle">PRAGMATIC PLAY</span>
                <h1>Gates of Olympus</h1>
                <p>Free Demo · Virtual Credits</p>
              </div>

              <div className="slot-frame">
                <iframe
                  src="https://www.demoslot.com/embed/gates-of-olympus/?key=dsk_vhr4c57h7tmzk2g3qfffx3oz&lang=en&autoplay=1"
                  title="Gates of Olympus"
                  allow="fullscreen; autoplay"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <p className="slot-credit">
                Free demo by{' '}
                <a
                  href="https://www.demoslot.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DemoSlot
                </a>
              </p>
            </section>
          ) : isVipPage ? (
            <VipClub />
          ) : isReferralPage ? (
            <ReferralPage
              referralBalances={referralBalances}
              onTransfer={transferReferralBalance}
              showNotice={showNotice}
            />
          ) : (
            <>
              <section className="hero">
                <img className="hero-image" src="/hero.png" alt="" />
                <div className="hero-content">
                  <span className="hero-label">WELCOME TO</span>
                  <h1>HABE <span>CASINO</span></h1>
                  <p>Your next level of entertainment</p>
                  <button
                    className="play-button"
                    onClick={() => selectPage('Games')}
                  >
                    Explore Games
                    <ArrowRight size={17} />
                  </button>
                </div>
              </section>

              <section className="home-vip-card">
                <div className="home-vip-icon"><Crown size={25} /></div>
                <div className="home-vip-info">
                  <span className="section-subtitle">HABE VIP CLUB</span>
                  <h2>Your Level: Bronze</h2>
                  <p>Unlock exclusive VIP rewards and benefits</p>
                  <div className="home-vip-progress"><span /></div>
                  <small>Progress to the next level</small>
                </div>
                <button
                  className="home-vip-button"
                  onClick={() => selectPage('VIP Club')}
                >
                  Explore VIP
                  <ArrowRight size={16} />
                </button>
              </section>

              <section className="games-section">
                <div className="section-heading">
                  <div>
                    <span className="section-subtitle">DISCOVER</span>
                    <h2>Popular Games</h2>
                  </div>
                  <button
                    className="view-all"
                    onClick={() => selectPage('Games')}
                  >
                    View All
                    <ArrowRight size={17} />
                  </button>
                </div>

                <div className="game-grid">
                  {games.map((game) => (
                    <button
                      className="game-card"
                      key={game.name}
                      onClick={() => {
                        if (game.name === 'Gates of Olympus') {
                          setActiveGame('Gates of Olympus')
                          setNotice('')
                        } else {
                          showNotice(`${game.name} — coming soon`)
                        }
                      }}
                    >
                      <div className="game-art">
                        <img src={game.image} alt={game.name} loading="lazy" />
                        <div className="game-art-gradient" />
                        <span className="game-category">{game.category}</span>
                      </div>
                      <div className="game-details">
                        <h3>{game.name}</h3>
                        <ArrowRight size={16} className="game-arrow" />
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}
        </main>

        <nav className="bottom-nav">
          {[
            { name: 'Home', icon: Home },
            { name: 'Games', icon: Gamepad2 },
            { name: 'Bonuses', icon: Gift },
            { name: 'Referral', icon: Users },
            { name: 'VIP Club', icon: Crown },
            { name: 'Profile', icon: UserRound },
          ].map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`bottom-nav-item ${activePage === name ? 'active' : ''}`}
              onClick={() => selectPage(name)}
            >
              <Icon size={21} strokeWidth={1.8} />
              <span>
                {name === 'VIP Club'
                  ? 'VIP'
                  : name === 'Referral'
                    ? 'Refer'
                    : name}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {notice && (
        <div className="toast" role="status">
          <Wallet size={17} />
          <span>{notice}</span>
        </div>
      )}
    </div>
  )
}

export default App