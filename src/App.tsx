import { useState } from 'react'
import {
  Home,
  Gamepad2,
  Gift,
  Crown,
  Trophy,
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
} from 'lucide-react'

import './App.css'

const games = [
  {
    name: 'Sweet Bonanza',
    category: 'SLOTS',
    image: '/games/sweet-bonanza.jpg',
  },
  {
    name: 'Gates of Olympus',
    category: 'SLOTS',
    image: '/games/gates-of-olympus.jpg',
  },
  {
    name: 'The Dog House',
    category: 'SLOTS',
    image: '/games/the-dog-house.jpg',
  },
  {
    name: 'Plinko',
    category: 'ARCADE',
    image: '/games/plinko.jpg',
  },
]

const navigation = [
  { name: 'Home', icon: Home },
  { name: 'Games', icon: Gamepad2 },
  { name: 'Bonuses', icon: Gift },
  { name: 'VIP Club', icon: Crown },
  { name: 'Tournaments', icon: Trophy },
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
                    <span className="vip-level-status">
                      {level.status}
                    </span>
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
            <div className="vip-benefit-icon">
              <Gift size={22} />
            </div>
            <div>
              <h3>Exclusive Bonuses</h3>
              <p>Special rewards for VIP members.</p>
            </div>
          </div>

          <div className="vip-benefit-card">
            <div className="vip-benefit-icon">
              <Headphones size={22} />
            </div>
            <div>
              <h3>Priority Support</h3>
              <p>Get dedicated assistance.</p>
            </div>
          </div>

          <div className="vip-benefit-card">
            <div className="vip-benefit-icon">
              <Crown size={22} />
            </div>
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

function App() {
  const [activePage, setActivePage] = useState('Home')
  const [activeGame, setActiveGame] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const selectPage = (page: string) => {
    setActivePage(page)
    setMobileMenuOpen(false)

    if (page === 'Home' || page === 'VIP Club') {
      setNotice('')
    } else {
      setNotice(`${page} — раздел находится в разработке`)
    }
  }

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2500)
  }

  const renderNavigation = (
    items: typeof navigation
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

  return (
    <div className="casino">

      {/* DESKTOP SIDEBAR */}

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">H</div>
          <div className="brand-text">
            HABE<span>CASINO</span>
          </div>
        </div>

        <div className="sidebar-content">
          <p className="menu-label">MENU</p>

          <nav className="side-menu">
            {renderNavigation(navigation)}
          </nav>

          <div className="menu-divider" />

          <p className="menu-label">ACCOUNT</p>

          <nav className="side-menu">
            {renderNavigation(accountNavigation)}
          </nav>
        </div>

        <div className="sidebar-footer">
          <Sparkles size={15} />
          <span>HABE CASINO © 2026</span>
        </div>
      </aside>

      {/* MOBILE MENU */}

      {mobileMenuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        >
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

            <nav className="side-menu">
              {renderNavigation(navigation)}
            </nav>

            <div className="menu-divider" />

            <p className="menu-label">ACCOUNT</p>

            <nav className="side-menu">
              {renderNavigation(accountNavigation)}
            </nav>
          </aside>
        </div>
      )}

      {/* MAIN CONTENT */}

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

            <button
              className="balance-pill"
              onClick={() => showNotice('Ваш баланс: 10,000 USDT')}
            >
              <span className="usdt-icon">₮</span>
              <strong>10,000</strong>
              <span className="currency">USDT</span>
              <ChevronDown size={15} className="balance-arrow" />
            </button>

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
          ) : (
            <>

              {/* HERO BANNER */}

              <section className="hero">

                <img
                  className="hero-image"
                  src="/hero.png"
                  alt=""
                />

                <div className="hero-content">
                  <span className="hero-label">
                    WELCOME TO
                  </span>

                  <h1>
                    HABE <span>CASINO</span>
                  </h1>

                  <p>
                    Your next level of entertainment
                  </p>

                  <button
                    className="play-button"
                    onClick={() => selectPage('Games')}
                  >
                    Explore Games
                    <ArrowRight size={17} />
                  </button>
                </div>

              </section>

              {/* VIP PREVIEW */}
              <section className="home-vip-card">
                <div className="home-vip-icon">
                  <Crown size={25} />
                </div>

                <div className="home-vip-info">
                  <span className="section-subtitle">HABE VIP CLUB</span>
                  <h2>Your Level: Bronze</h2>
                  <p>Unlock exclusive VIP rewards and benefits</p>

                  <div className="home-vip-progress">
                    <span />
                  </div>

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

              {/* GAMES */}
              <section className="games-section">

                <div className="section-heading">
                  <div>
                    <span className="section-subtitle">
                      DISCOVER
                    </span>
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
                        <img
                          src={game.image}
                          alt={game.name}
                          loading="lazy"
                        />

                        <div className="game-art-gradient" />

                        <span className="game-category">
                          {game.category}
                        </span>
                      </div>

                      <div className="game-details">
                        <h3>{game.name}</h3>
                        <ArrowRight
                          size={16}
                          className="game-arrow"
                        />
                      </div>
                    </button>
                  ))}

                </div>

              </section>

            </>
          )}

        </main>

        {/* MOBILE BOTTOM NAVIGATION */}

        <nav className="bottom-nav">
          {[
            { name: 'Home', icon: Home },
            { name: 'Games', icon: Gamepad2 },
            { name: 'Bonuses', icon: Gift },
            { name: 'VIP Club', icon: Crown },
            { name: 'Profile', icon: UserRound },
          ].map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`bottom-nav-item ${
                activePage === name ? 'active' : ''
              }`}
              onClick={() => selectPage(name)}
            >
              <Icon size={21} strokeWidth={1.8} />
              <span>{name === 'VIP Club' ? 'VIP' : name}</span>
            </button>
          ))}
        </nav>

      </div>

      {/* NOTIFICATION */}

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