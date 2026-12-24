
import { useState } from 'react'
import {
  Home,
  Gamepad2,
  Gift,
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
  { name: 'Tournaments', icon: Trophy },
]

const accountNavigation = [
  { name: 'Profile', icon: UserRound },
  { name: 'Settings', icon: Settings },
]

function App() {
  const [activePage, setActivePage] = useState('Home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const selectPage = (page: string) => {
    setActivePage(page)
    setMobileMenuOpen(false)

    if (page !== 'Home') {
      setNotice(`${page} — раздел находится в разработке`)
    } else {
      setNotice('')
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
                  onClick={() =>
                    showNotice(`${game.name} — скоро появится`)
                  }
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
                    <ArrowRight size={16} className="game-arrow" />
                  </div>
                </button>
              ))}

            </div>

          </section>

        </main>

        {/* MOBILE BOTTOM NAVIGATION */}

        <nav className="bottom-nav">
          {[
            { name: 'Home', icon: Home },
            { name: 'Games', icon: Gamepad2 },
            { name: 'Bonuses', icon: Gift },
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
              <span>{name}</span>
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
