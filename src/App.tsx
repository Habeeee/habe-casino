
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

function App() {
  return (
    <div className="casino">
      <aside className="sidebar">
        <div className="logo">
          HABE <span>CASINO</span>
        </div>

        <p className="menu-label">MENU</p>
        <nav className="side-menu">
          <a className="active">⌂ <span>Home</span></a>
          <a>🎮 <span>Games</span></a>
          <a>🎁 <span>Bonuses</span></a>
          <a>🏆 <span>Tournaments</span></a>
        </nav>

        <p className="menu-label">ACCOUNT</p>
        <nav className="side-menu">
          <a>👤 <span>Profile</span></a>
          <a>⚙ <span>Settings</span></a>
        </nav>

        <div className="sidebar-bottom">HABE CASINO © 2026</div>
      </aside>

      <div className="content">
        <header className="header">
          <div className="mobile-logo">
            HABE <span>CASINO</span>
          </div>

          <div className="header-right">
            <div className="demo-tag">DEMO MODE</div>
            <button className="profile">👤</button>
          </div>
        </header>

        <main className="main">
          <section className="hero">
            <img src="/hero.jpg" alt="HABE Casino" />
            <div className="hero-overlay">
              <p className="subtitle">WELCOME TO</p>
              <h1>HABE <span>CASINO</span></h1>
              <p>YOUR NEXT LEVEL OF ENTERTAINMENT</p>
              <button className="play-button">PLAY NOW →</button>
            </div>
          </section>

          <section className="balance">
            <div>
              <p>YOUR DEMO BALANCE</p>
              <h2>10,000 <span>COINS</span></h2>
            </div>
            <button className="deposit">+ GET COINS</button>
          </section>

          <section className="games">
            <div className="section-title">
              <div>
                <p className="menu-label">DISCOVER</p>
                <h2>Popular Games</h2>
              </div>
              <span>VIEW ALL →</span>
            </div>

            <div className="game-grid">
              {games.map((game) => (
                <div className="game-card" key={game.name}>
                  <div className="game-image">
                    <img src={game.image} alt={game.name} />
                  </div>
                  <div className="game-info">
                    <p>{game.category}</p>
                    <h3>{game.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <nav className="bottom-nav">
          <a className="active">⌂<span>HOME</span></a>
          <a>🎮<span>GAMES</span></a>
          <a>🎁<span>BONUSES</span></a>
          <a>👤<span>PROFILE</span></a>
        </nav>
      </div>
    </div>
  )
}

export default App
