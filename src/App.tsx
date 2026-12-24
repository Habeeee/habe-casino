
import './App.css'

function App() {
  return (
    <div className="casino">
      <header className="header">
        <div className="logo">
          HABE <span>CASINO</span>
        </div>
        <button className="profile">👤</button>
      </header>

      <main className="main">
        <section className="welcome">
          <p className="subtitle">WELCOME TO</p>
          <h1>HABE <span>CASINO</span></h1>
          <p className="description">
            Experience the thrill of gaming
          </p>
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
            <h2>Popular Games</h2>
            <span>VIEW ALL →</span>
          </div>

          <div className="game-grid">
            <div className="game-card">
              <div className="game-image slots">🎰</div>
              <h3>Golden Slots</h3>
              <p>5 REELS · DEMO</p>
            </div>

            <div className="game-card">
              <div className="game-image gems">💎</div>
              <h3>Diamond Rush</h3>
              <p>5 REELS · DEMO</p>
            </div>

            <div className="game-card">
              <div className="game-image lucky">🍀</div>
              <h3>Lucky Clover</h3>
              <p>5 REELS · DEMO</p>
            </div>

            <div className="game-card">
              <div className="game-image gold">👑</div>
              <h3>Royal Gold</h3>
              <p>5 REELS · DEMO</p>
            </div>
          </div>
        </section>
      </main>

      <nav className="bottom-nav">
        <div className="nav-item active">⌂<span>HOME</span></div>
        <div className="nav-item">🎰<span>GAMES</span></div>
        <div className="nav-item">🎁<span>BONUSES</span></div>
        <div className="nav-item">👤<span>PROFILE</span></div>
      </nav>
    </div>
  )
}

export default App
