
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Home,
  Gamepad2,
  Gift,
  Crown,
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
  ArrowUpRight,
  Network,
  AlertCircle,
  QrCode,
  Search,
  Heart,
  SlidersHorizontal,
  Clock,
  Maximize2,
  Minimize2,
  Sparkles as NoticeSparkles,
} from 'lucide-react'

import './App.css'
import './WalletPage.css'
import BonusesPage from './BonusesPage'

type Currency = 'BTC' | 'ETH' | 'SOL' | 'USDT' | 'XRP'

type Game = {
  name: string
  category: 'SLOTS' | 'INSTANT'
  image: string
  provider: string
  popular?: boolean
  isNew?: boolean
  playable?: boolean
}

const games: Game[] = [
  {
    name: 'Sweet Bonanza',
    category: 'SLOTS',
    image: '/games/sweet-bonanza.jpg',
    provider: 'Pragmatic Play',
    popular: true,
  },
  {
    name: 'Gates of Olympus',
    category: 'SLOTS',
    image: '/games/gates-of-olympus.jpg',
    provider: 'Pragmatic Play',
    popular: true,
    playable: true,
  },
  {
    name: 'The Dog House',
    category: 'SLOTS',
    image: '/games/the-dog-house.jpg',
    provider: 'Pragmatic Play',
    popular: true,
  },
  { name: 'Plinko', category: 'INSTANT', image: '/games/plinko.jpg', provider: 'Pragmatic Play', popular: true },
  { name: 'Sugar Rush', category: 'SLOTS', image: '/games/sugar-rush.svg', provider: 'Pragmatic Play', isNew: true },
  { name: 'Big Bass Bonanza', category: 'SLOTS', image: '/games/big-bass-bonanza.svg', provider: 'Pragmatic Play', isNew: true },
  { name: 'Starlight Princess', category: 'SLOTS', image: '/games/starlight-princess.svg', provider: 'Pragmatic Play', isNew: true },
  { name: 'Fruit Party', category: 'SLOTS', image: '/games/fruit-party.svg', provider: 'Pragmatic Play', isNew: true },
  { name: 'Wolf Gold', category: 'SLOTS', image: '/games/wolf-gold.svg', provider: 'Pragmatic Play' },
  { name: 'The Wild Machine', category: 'SLOTS', image: '/games/the-wild-machine.svg', provider: 'Pragmatic Play' },
  { name: 'Madame Destiny Megaways', category: 'SLOTS', image: '/games/madame-destiny.svg', provider: 'Pragmatic Play' },
  { name: 'John Hunter and the Tomb of the Scarab Queen', category: 'SLOTS', image: '/games/scarab-queen.svg', provider: 'Pragmatic Play' },
]

const navigation = [
  { name: 'Home', icon: Home },
  { name: 'Games', icon: Gamepad2 },
  { name: 'Bonuses', icon: Gift },
  { name: 'VIP Club', icon: Crown },
  { name: 'Referral', icon: Users },
  { name: 'Wallet', icon: Wallet },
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

const currencyOptions: { code: Currency; name: string }[] = [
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

const networks: Record<Currency, string[]> = {
  BTC: ['Bitcoin'],
  ETH: ['ERC20 (Ethereum)'],
  SOL: ['Solana'],
  USDT: ['TRC20 (Tron)', 'ERC20 (Ethereum)', 'BEP20 (BNB Smart Chain)'],
  XRP: ['XRP Ledger'],
}

const depositAddresses: Record<Currency, Record<string, string>> = {
  BTC: {
    Bitcoin: 'bc1qdemo8habe7casino9deposit000000000000',
  },
  ETH: {
    'ERC20 (Ethereum)': '0xDEMO1234567890ABCDEF1234567890ABCDEF1234',
  },
  SOL: {
    Solana: 'DEMOsolHABE1234567890CASINO1234567890',
  },
  USDT: {
    'TRC20 (Tron)': 'TDEMO1234567890HABE1234567890',
    'ERC20 (Ethereum)': '0xDEMO1234567890ABCDEF1234567890ABCDEF1234',
    'BEP20 (BNB Smart Chain)': '0xDEMO1234567890ABCDEF1234567890ABCDEF1234',
  },
  XRP: {
    'XRP Ledger': 'rDEMO1234567890HABE123456789',
  },
}

function GameCover({ game }: { game: Game }) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading')
  return (
    <span className={`game-cover-image ${state}`}>
      {state !== 'error' ? (
        <img src={game.image} alt={game.name} loading="lazy"
          onLoad={() => setState('loaded')} onError={() => setState('error')} />
      ) : (
        <span className="game-cover-fallback"><Gamepad2 size={25} />{game.name}</span>
      )}
    </span>
  )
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
    maximumFractionDigits: 2,
  })
}

function formatCrypto(amount: number) {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 8,
  })
}

/* =========================
   GAMES CATALOG
========================= */

function GamesPage({
  onOpenGame,
  favorites,
  onToggleFavorite,
}: {
  onOpenGame: (game: Game) => void
  favorites: string[]
  onToggleFavorite: (gameName: string) => void
}) {
  const [activeCategory, setActiveCategory] = useState('All Games')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProvider, setSelectedProvider] = useState('All Providers')

  const categories = ['All Games', 'Popular', 'New Games', 'Favorites']

  const providers = useMemo(
    () => ['All Providers', ...Array.from(new Set(games.map((game) => game.provider)))],
    [],
  )

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSearch = game.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase().trim())

      const matchesProvider =
        selectedProvider === 'All Providers' ||
        game.provider === selectedProvider

      let matchesCategory = true

      if (activeCategory === 'Popular') {
        matchesCategory = Boolean(game.popular)
      }

      if (activeCategory === 'New Games') {
        matchesCategory = Boolean(game.isNew)
      }

      if (activeCategory === 'Favorites') {
        matchesCategory = favorites.includes(game.name)
      }

      return matchesSearch && matchesProvider && matchesCategory
    })
  }, [activeCategory, searchQuery, selectedProvider, favorites])

  return (
    <div className="games-page">
      <style>{`
        .games-page {
          width: 100%;
          max-width: none; margin: 0; padding: 0 0 40px;
        }

        .games-page-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .games-page-heading h1 {
          margin: 5px 0 7px;
          color: #f5f5f5;
          font-size: clamp(27px, 4vw, 35px);
          font-weight: 800;
          letter-spacing: -1px;
        }

        .games-page-heading p {
          margin: 0;
          color: #92949e;
          font-size: 13px;
        }

        .games-heading-icon {
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #e8b94f;
          background: rgba(232, 185, 79, 0.1);
          border: 1px solid rgba(232, 185, 79, 0.17);
          border-radius: 15px;
        }

        .games-toolbar {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
        }

        .games-search {
          position: relative;
          flex: 1;
          min-width: 0;
        }

        .games-search svg {
          position: absolute;
          top: 50%;
          left: 15px;
          transform: translateY(-50%);
          color: #777984;
          pointer-events: none;
        }

        .games-search input {
          width: 100%;
          height: 47px;
          padding: 0 15px 0 44px;
          color: #f5f5f5;
          background: #181a20;
          border: 1px solid #292b32;
          border-radius: 11px;
          outline: none;
          font-family: inherit;
          font-size: 13px;
          transition: border-color 0.2s;
        }

        .games-search input:focus {
          border-color: #e8b94f;
        }

        .games-search input::placeholder {
          color: #777984;
        }

        .games-provider-select {
          width: 190px;
          height: 47px;
          padding: 0 13px;
          color: #e5e5e8;
          background: #181a20;
          border: 1px solid #292b32;
          border-radius: 11px;
          outline: none;
          font-family: inherit;
          font-size: 12px;
          cursor: pointer;
        }

        .games-provider-select:focus {
          border-color: #e8b94f;
        }

        .games-categories {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 25px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .games-categories::-webkit-scrollbar {
          display: none;
        }

        .games-category-button {
          min-height: 39px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 0 16px;
          color: #92949e;
          background: #181a20;
          border: 1px solid #292b32;
          border-radius: 9px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
          cursor: pointer;
          transition: 0.2s;
        }

        .games-category-button:hover {
          color: #f5f5f5;
          border-color: #55565d;
        }

        .games-category-button.active {
          color: #171717;
          background: #e8b94f;
          border-color: #e8b94f;
        }

        .games-results-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 16px;
        }

        .games-results-heading h2 {
          margin: 0;
          color: #f5f5f5;
          font-size: 17px;
          font-weight: 800;
        }

        .games-results-count {
          color: #777984;
          font-size: 11px;
        }

        .games-catalog-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 19px;
        }

        .games-catalog-card {
          position: relative;
          min-width: 0;
          padding: 0;
          overflow: hidden;
          text-align: left;
          background: #181a20;
          border: 1px solid #292b32;
          border-radius: 13px;
          cursor: pointer;
          transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }

        .games-catalog-card:hover {
          transform: translateY(-5px);
          border-color: rgba(232, 185, 79, 0.65);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.24);
        }

        .games-catalog-art {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          overflow: hidden;
          background: #111216;
        }

        .games-catalog-art img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform 0.35s ease;
        }

        .games-catalog-card:hover .games-catalog-art img {
          transform: scale(1.07);
        }

        .games-catalog-gradient {
          position: absolute;
          inset: 35% 0 0;
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
          pointer-events: none;
        }

        .games-catalog-tag {
          position: absolute;
          top: 11px;
          left: 11px;
          padding: 6px 9px;
          color: #171717;
          background: #e8b94f;
          border-radius: 6px;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.5px;
        }

        .games-favorite-button {
          position: absolute;
          top: 9px;
          right: 9px;
          z-index: 2;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          background: rgba(12, 13, 16, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.13);
          border-radius: 9px;
          cursor: pointer;
          transition: 0.2s;
        }

        .games-favorite-button:hover,
        .games-favorite-button.active {
          color: #e8b94f;
          background: rgba(12, 13, 16, 0.92);
        }

        .games-catalog-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 13px 13px 14px;
        }

        .games-catalog-info > div {
          min-width: 0;
        }

        .games-catalog-info h3 {
          margin: 0 0 5px;
          overflow: hidden;
          color: #f5f5f5;
          font-size: 13px;
          font-weight: 800;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .games-catalog-provider {
          color: #92949e;
          font-size: 10px;
        }

        .games-catalog-arrow {
          flex-shrink: 0;
          color: #e8b94f;
          transition: transform 0.2s;
        }

        .games-catalog-card:hover .games-catalog-arrow {
          transform: translateX(3px);
        }

        .games-empty-state {
          grid-column: 1 / -1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 230px;
          padding: 30px;
          color: #92949e;
          background: #181a20;
          border: 1px solid #292b32;
          border-radius: 13px;
          text-align: center;
        }

        .games-empty-state svg {
          margin-bottom: 13px;
          color: #e8b94f;
        }

        .games-empty-state h3 {
          margin: 0 0 7px;
          color: #f5f5f5;
          font-size: 16px;
        }

        .games-empty-state p {
          margin: 0;
          font-size: 12px;
        }

        @media (max-width: 1000px) {
          .games-catalog-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 15px;
          }
        }

        @media (max-width: 650px) {
          .games-page { padding-top: 0; }
          .game-detail-page { padding-top: 17px; }

          .games-page-heading {
            margin-bottom: 21px;
          }

          .games-toolbar {
            flex-direction: column;
            align-items: stretch;
          }

          .games-provider-select {
            width: 100%;
          }

          .games-categories {
            margin-right: -4px;
            padding-bottom: 3px;
          }

          .games-catalog-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .games-catalog-info {
            padding: 11px 10px 12px;
          }

          .games-catalog-info h3 {
            font-size: 11px;
          }

          .games-catalog-provider {
            font-size: 9px;
          }

          .games-catalog-tag {
            top: 8px;
            left: 8px;
            padding: 5px 7px;
            font-size: 8px;
          }

          .games-favorite-button {
            top: 7px;
            right: 7px;
            width: 30px;
            height: 30px;
          }

          .game-detail-title {
            align-items: flex-start;
            flex-direction: column;
          }

          .game-detail-frame iframe {
            aspect-ratio: 3 / 4;
          }

          .game-coming-soon {
            min-height: 330px;
          }

          .game-coming-soon h2 {
            font-size: 21px;
          }
        }
      `}</style>

      <div className="games-page-heading">
        <div>
          <h1>All Games</h1>
          <p>Explore our collection of exciting slot games.</p>
        </div>
        <div className="games-heading-icon">
          <Gamepad2 size={28} />
        </div>
      </div>

      <div className="games-toolbar">
        <div className="games-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>

        <select
          className="games-provider-select"
          value={selectedProvider}
          onChange={(event) => setSelectedProvider(event.target.value)}
          aria-label="Filter by provider"
        >
          {providers.map((provider) => (
            <option key={provider} value={provider}>
              {provider}
            </option>
          ))}
        </select>
      </div>

      <div className="games-categories">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={`games-category-button ${
              activeCategory === category ? 'active' : ''
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category === 'Favorites' && <Heart size={14} />}
            {category === 'All Games' && <Gamepad2 size={14} />}
            {category === 'Popular' && <TrendingUp size={14} />}
            {category === 'New Games' && <Clock size={14} />}
            {category}
          </button>
        ))}
      </div>

      <div className="games-results-heading">
        <h2>
          {activeCategory === 'All Games'
            ? 'All Games'
            : activeCategory}
        </h2>
        <span className="games-results-count">
          {filteredGames.length} {filteredGames.length === 1 ? 'game' : 'games'}
        </span>
      </div>

      <div className="games-catalog-grid">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => {
            const isFavorite = favorites.includes(game.name)

            return (
              <button
                type="button"
                className="games-catalog-card"
                key={game.name}
                onClick={() => onOpenGame(game)}
              >
                <div className="games-catalog-art">
                  <GameCover game={game} />
                  <div className="games-catalog-gradient" />

                  {game.popular && (
                    <span className="games-catalog-tag">POPULAR</span>
                  )}

                  <button
                    type="button"
                    className={`games-favorite-button ${
                      isFavorite ? 'active' : ''
                    }`}
                    aria-label={
                      isFavorite
                        ? `Remove ${game.name} from favorites`
                        : `Add ${game.name} to favorites`
                    }
                    onClick={(event) => {
                      event.stopPropagation()
                      onToggleFavorite(game.name)
                    }}
                  >
                    <Heart
                      size={17}
                      fill={isFavorite ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <div className="games-catalog-info">
                  <div>
                    <h3>{game.name}</h3>
                    <span className="games-catalog-provider">
                      {game.provider}
                    </span>
                  </div>
                  <ArrowRight size={17} className="games-catalog-arrow" />
                </div>
              </button>
            )
          })
        ) : (
          <div className="games-empty-state">
            <SlidersHorizontal size={29} />
            <h3>No games found</h3>
            <p>
              {activeCategory === 'Favorites'
                ? 'Add games to your favorites to see them here.'
                : 'Try changing your search or filters.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

/* =========================
   DEPOSIT MODAL
========================= */

function DepositModal({
  initialCurrency,
  onClose,
  showNotice,
  inline = false,
}: {
  initialCurrency: Currency
  onClose?: () => void
  showNotice: (message: string) => void
  inline?: boolean
}) {
  const [currency, setCurrency] = useState<Currency>(initialCurrency)
  const [network, setNetwork] = useState(networks[initialCurrency][0])
  const [copied, setCopied] = useState(false)

  const address = depositAddresses[currency][network]

  const handleCurrencyChange = (value: Currency) => {
    setCurrency(value)
    setNetwork(networks[value][0])
    setCopied(false)
  }

  const handleNetworkChange = (value: string) => {
    setNetwork(value)
    setCopied(false)
  }

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      showNotice('Deposit address copied')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      showNotice('Could not copy address')
    }
  }

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(address)}`

  useEffect(() => {
    if (inline) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose?.()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose, inline])

  return (
    <div className={inline ? 'deposit-inline' : 'deposit-overlay'} onClick={inline ? undefined : onClose}>
      <style>{`
        .deposit-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(0, 0, 0, 0.78);
          backdrop-filter: blur(7px);
          overflow-y: auto;
        }

        .deposit-modal {
          position: relative;
          width: 100%;
          max-width: 470px;
          max-height: calc(100vh - 40px);
          overflow-y: auto;
          background: #181a20;
          border: 1px solid #292b32;
          border-radius: 18px;
          padding: 25px;
          box-shadow: 0 20px 70px rgba(0, 0, 0, 0.5);
          animation: depositAppear 0.2s ease;
        }

        @keyframes depositAppear {
          from { opacity: 0; transform: translateY(12px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .deposit-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 25px;
        }

        .deposit-modal-heading {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .deposit-modal-icon {
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #e8b94f;
          background: rgba(232, 185, 79, 0.12);
          border-radius: 12px;
        }

        .deposit-modal-heading h2 {
          margin: 0 0 5px;
          color: #f5f5f5;
          font-size: 20px;
          font-weight: 800;
        }

        .deposit-modal-heading p {
          margin: 0;
          color: #92949e;
          font-size: 12px;
        }

        .deposit-close {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #292b32;
          border-radius: 9px;
          color: #92949e;
          background: #202229;
          cursor: pointer;
          transition: 0.2s;
        }

        .deposit-close:hover {
          color: #fff;
          background: #292b32;
        }

        .deposit-field {
          margin-bottom: 19px;
        }

        .deposit-field label {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
          color: #d7d7dc;
          font-size: 13px;
          font-weight: 700;
        }

        .deposit-field label svg {
          color: #e8b94f;
        }

        .deposit-currency-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 8px;
        }

        .deposit-currency-option {
          min-width: 0;
          min-height: 76px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 9px 4px;
          color: #92949e;
          background: #111216;
          border: 1px solid #292b32;
          border-radius: 11px;
          cursor: pointer;
          transition: 0.2s;
        }

        .deposit-currency-option strong {
          font-size: 11px;
          font-weight: 800;
        }

        .deposit-currency-option.active {
          color: #ffcf62;
          background: rgba(232, 185, 79, 0.09);
          border-color: #e8b94f;
        }

        .deposit-currency-option:hover {
          border-color: #e8b94f;
        }

        .deposit-network-select {
          width: 100%;
          height: 47px;
          padding: 0 13px;
          color: #f5f5f5;
          background: #111216;
          border: 1px solid #292b32;
          border-radius: 10px;
          outline: none;
          font-family: inherit;
          font-size: 13px;
        }

        .deposit-network-select:focus {
          border-color: #e8b94f;
        }

        .deposit-address-box {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          padding: 13px;
          background: #111216;
          border: 1px solid #292b32;
          border-radius: 10px;
        }

        .deposit-address {
          flex: 1;
          min-width: 0;
          overflow-wrap: anywhere;
          color: #f5f5f5;
          font-size: 12px;
          line-height: 1.6;
          font-weight: 600;
        }

        .deposit-copy-button {
          width: 36px;
          height: 36px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #e8b94f;
          background: rgba(232, 185, 79, 0.1);
          border: 1px solid rgba(232, 185, 79, 0.2);
          border-radius: 8px;
          cursor: pointer;
        }

        .deposit-qr-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 19px 15px;
          background: #111216;
          border: 1px solid #292b32;
          border-radius: 12px;
        }

        .deposit-qr-image {
          width: 165px;
          height: 165px;
          padding: 8px;
          background: #fff;
          border-radius: 10px;
          object-fit: contain;
        }

        .deposit-qr-caption {
          margin: 12px 0 0;
          color: #92949e;
          font-size: 11px;
          text-align: center;
        }

        .deposit-warning {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin-top: 17px;
          padding: 12px;
          color: #d6b76e;
          background: rgba(232, 185, 79, 0.08);
          border: 1px solid rgba(232, 185, 79, 0.16);
          border-radius: 10px;
          font-size: 11px;
          line-height: 1.6;
        }

        .deposit-warning svg {
          flex-shrink: 0;
          margin-top: 1px;
        }

        .deposit-demo-label {
          display: block;
          margin-top: 13px;
          color: #777984;
          font-size: 10px;
          text-align: center;
        }

        @media (max-width: 480px) {
          .deposit-overlay {
            padding: 12px;
            align-items: center;
          }

          .deposit-modal {
            padding: 19px;
            border-radius: 15px;
            max-height: calc(100vh - 24px);
          }

          .deposit-currency-grid {
            gap: 5px;
          }

          .deposit-currency-option {
            min-height: 69px;
          }

          .deposit-currency-option strong {
            font-size: 10px;
          }

          .deposit-qr-image {
            width: 145px;
            height: 145px;
          }
        }
      `}</style>

      <div className="deposit-modal" onClick={(event) => event.stopPropagation()}>
        <div className="deposit-modal-header">
          <div className="deposit-modal-heading">
            <div className="deposit-modal-icon">
              <ArrowDownLeft size={24} />
            </div>
            <div>
              <h2>Deposit Funds</h2>
              <p>Deposit cryptocurrency to your wallet</p>
            </div>
          </div>

          {!inline && <button
            type="button"
            className="deposit-close"
            onClick={onClose}
            aria-label="Close deposit window"
          >
            <X size={19} />
          </button>}
        </div>

        <div className="deposit-field deposit-currency-field">
          <label>
            <Wallet size={16} />
            Select Cryptocurrency
          </label>

          <div className="deposit-currency-grid">
            {currencyOptions.map((item) => (
              <button
                type="button"
                key={item.code}
                className={`deposit-currency-option ${
                  currency === item.code ? 'active' : ''
                }`}
                onClick={() => handleCurrencyChange(item.code)}
              >
                <CryptoIcon currency={item.code} size={25} />
                <strong>{item.code}</strong>
              </button>
            ))}
          </div>
        </div>

        <div className="deposit-field deposit-network-field">
          <label htmlFor="deposit-network">
            <Network size={16} />
            Select Network
          </label>

          <select
            id="deposit-network"
            className="deposit-network-select"
            value={network}
            onChange={(event) => handleNetworkChange(event.target.value)}
          >
            {networks[currency].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="deposit-field deposit-address-field">
          <label>
            <Wallet size={16} />
            Deposit Address
          </label>

          <div className="deposit-address-box">
            <span className="deposit-address">{address}</span>

            <button
              type="button"
              className="deposit-copy-button"
              onClick={copyAddress}
              aria-label="Copy deposit address"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
        </div>

        <div className="deposit-field deposit-qr-field">
          <label>
            <QrCode size={16} />
            QR Code
          </label>

          <div className="deposit-qr-section">
            <img
              className="deposit-qr-image"
              src={qrCodeUrl}
              alt={`${currency} deposit address QR code`}
            />
            <p className="deposit-qr-caption">
              Scan this QR code with your wallet to send {currency}.
            </p>
          </div>
        </div>

        <div className="deposit-warning">
          <AlertCircle size={17} />
          <span>
            Only send {currency} using the {network} network.
            Sending funds through another network may result in loss of funds.
          </span>
        </div>

        <span className="deposit-demo-label">
          Service not connected · Test deposit address · No real transactions
        </span>
      </div>
    </div>
  )
}

/* =========================
   VIP CLUB
========================= */

function VipClub() {
  return (
    <div className="vip-page">
      <div className="vip-heading">
        <div>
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
          <div className="vip-crown"><Crown size={35} /></div>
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
                  <div className="vip-level-icon"><Icon size={25} /></div>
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

/* =========================
   REFERRAL PAGE
========================= */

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
          <h1>Referral Program</h1>
          <p>Invite friends and earn 1% from their deposits.</p>
        </div>
        <div className="referral-heading-icon"><Users size={29} /></div>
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
        <div className="referral-percent-icon"><TrendingUp size={34} /></div>
      </section>

      <div className="referral-stats">
        <div className="referral-stat-card">
          <div className="referral-stat-icon"><Users size={20} /></div>
          <span>INVITED FRIENDS</span>
          <strong>24</strong>
          <small>Sample statistics</small>
        </div>
        <div className="referral-stat-card">
          <div className="referral-stat-icon"><TrendingUp size={20} /></div>
          <span>TOTAL EARNED</span>
          <strong className="referral-total-earned">
            <CryptoIcon currency="USDT" size={20} />
            <span>$125.00</span>
          </strong>
          <small>USD equivalent · Preview</small>
        </div>
      </div>

      <section className="referral-wallet-card">
        <div className="referral-section-heading">
          <div>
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
          Service not connected · No real transactions
        </div>
      </section>

      <section className="referral-link-card">
        <div className="referral-section-heading">
          <div>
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
          A personal Telegram referral link
          will be connected when the backend is ready.
        </p>
      </section>

      <section className="referral-rules-card">
        <div className="referral-section-heading">
          <div>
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
        All figures and referral activity shown here are sample data.
      </div>
    </div>
  )
}

/* =========================
   WITHDRAWAL PAGE
========================= */

type WalletTab = 'Deposit' | 'Withdraw' | 'History'

function WalletPage({
  currency, onCurrencyChange, balances, prices, pricesLoading, showNotice,
}: {
  currency: Currency
  onCurrencyChange: (currency: Currency) => void
  balances: Record<Currency, number>
  prices: Record<Currency, number>
  pricesLoading: boolean
  showNotice: (message: string) => void
}) {
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false)
  const currencyMenuRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!currencyMenuOpen) return
    const closeOutside = (event: PointerEvent) => {
      if (!currencyMenuRef.current?.contains(event.target as Node)) setCurrencyMenuOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCurrencyMenuOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [currencyMenuOpen])
  const [tab, setTab] = useState<WalletTab>('Deposit')
  const [filter, setFilter] = useState('All')
  const value = balances[currency] * prices[currency]
  const balanceLabel = pricesLoading ? 'Loading...' : formatUsd(value > 0 ? value : 0)

  return (
    <section className="wallet-page">
      <header className="wallet-page-heading">
        <h1>Wallet</h1>
        <p>Manage your balance and transactions.</p>
      </header>
      <div className="wallet-overview">
        <div>
          <span className="wallet-overview-label">Available balance</span>
          <strong>{balanceLabel}</strong>
        </div>
        <div className="wallet-page-currency" ref={currencyMenuRef}>
          <span className="wallet-currency-label">Wallet currency</span>
          <button type="button" className="balance-pill" aria-expanded={currencyMenuOpen}
            onClick={() => setCurrencyMenuOpen(!currencyMenuOpen)}>
            <CryptoIcon currency={currency} size={21} />
            <strong>{currency}</strong>
            <ChevronDown size={15} className="balance-arrow" />
          </button>
          {currencyMenuOpen && (
            <div className="wallet-dropdown wallet-page-currency-menu">
              {currencyOptions.map((item) => (
                <button type="button" key={item.code}
                  className={`wallet-option ${currency === item.code ? 'active' : ''}`}
                  aria-pressed={currency === item.code}
                  onClick={() => { onCurrencyChange(item.code); setCurrencyMenuOpen(false) }}>
                  <CryptoIcon currency={item.code} size={25} />
                  <span className="wallet-option-info"><strong>{item.code}</strong><small>{item.name}</small></span>
                  {currency === item.code && <Check size={16} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="wallet-tabs" role="group" aria-label="Wallet sections">
        {(['Deposit', 'Withdraw', 'History'] as WalletTab[]).map((item) => (
          <button type="button" key={item} className={tab === item ? 'active' : ''}
            aria-pressed={tab === item} onClick={() => setTab(item)}>{item}</button>
        ))}
      </div>
      {tab === 'Deposit' ? (
        <div className="wallet-deposit-content">
          <DepositModal key={currency} initialCurrency={currency} inline showNotice={showNotice} />
        </div>
      ) : tab === 'Withdraw' ? (
        <div className="wallet-withdraw-content">
          <WithdrawalPage key={currency} initialCurrency={currency} balances={balances}
            prices={prices} pricesLoading={pricesLoading} showNotice={showNotice} />
        </div>
      ) : (
        <div className="wallet-panel">
          <h2>Transaction history</h2>
          <div className="wallet-filters" role="group" aria-label="Filter transactions">
            {['All', 'Deposits', 'Withdrawals', 'Bonuses'].map((item) => (
              <button type="button" key={item} className={filter === item ? 'active' : ''}
                aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
          <div className="wallet-empty">
            <Clock size={24} />
            <strong>No transactions yet</strong>
            <span>Transactions will appear here when the history service is connected.</span>
          </div>
        </div>
      )}
    </section>
  )
}

function WithdrawalPage({
  initialCurrency = 'USDT',
  balances,
  prices,
  pricesLoading,
  showNotice,
}: {
  initialCurrency?: Currency
  balances: Record<Currency, number>
  prices: Record<Currency, number>
  pricesLoading: boolean
  showNotice: (message: string) => void
}) {
  const [currency, setCurrency] = useState<Currency>(initialCurrency)
  const [network, setNetwork] = useState(networks[initialCurrency][0])
  const [address, setAddress] = useState('')
  const [amount, setAmount] = useState('')

  const balance = balances[currency]
  const price = prices[currency]
  const balanceUsd = balance * price
  const numericAmount = Number(amount)
  const availableUsd = Math.floor(balanceUsd * 100) / 100
  const canWithdraw = Boolean(network && address.trim() && amount.trim()) &&
    Number.isFinite(numericAmount) && numericAmount > 0 && numericAmount <= availableUsd && availableUsd > 0 && !pricesLoading

  const handleCurrencyChange = (value: Currency) => {
    setCurrency(value)
    setNetwork(networks[value][0])
    setAddress('')
    setAmount('')
  }

  const handleWithdraw = () => {
    if (!network || !address.trim() || !amount.trim()) {
      showNotice('Please fill in all withdrawal fields')
      return
    }

    if (numericAmount <= 0 || !Number.isFinite(numericAmount)) {
      showNotice('Enter a valid withdrawal amount')
      return
    }

    if (numericAmount > availableUsd) {
      showNotice('Insufficient balance')
      return
    }

    showNotice('Withdrawal service is not connected. Request was not sent')
  }

  return (
    <div className="withdraw-page">
      <div className="withdraw-heading">
        <div>
          <h1>Withdraw Funds</h1>
          <p>Withdraw your available USD balance.</p>
        </div>
        <div className="withdraw-heading-icon">
          <ArrowUpRight size={29} />
        </div>
      </div>

      <div className="withdraw-warning">
        <AlertCircle size={20} />
        <p>
          <strong>Account verification required.</strong>{' '}
          To withdraw funds, you must verify your account by making your first
          deposit. Withdrawals will become available after your deposit has
          been confirmed.
        </p>
      </div>

      <section className="withdraw-card">
        <div className="withdraw-section-heading">
          <div>
            <h2>Choose Currency</h2>
          </div>
          <Wallet size={23} />
        </div>

        <div className="withdraw-currency-grid">
          {currencyOptions.map((item) => (
            <button
              type="button"
              key={item.code}
              className={`withdraw-currency-option ${
                currency === item.code ? 'active' : ''
              }`}
              onClick={() => handleCurrencyChange(item.code)}
            >
              <CryptoIcon currency={item.code} size={28} />
              <span>
                <strong>{item.code}</strong>
                <small>{item.name}</small>
              </span>
              {currency === item.code && <Check size={17} />}
            </button>
          ))}
        </div>

        <div className="withdraw-balance-box">
          <div className="withdraw-balance-top">
            <span>AVAILABLE BALANCE</span>
          </div>
          <div className="withdraw-balance-main">
            <div>
              <strong>{price > 0 && !pricesLoading ? formatUsd(availableUsd) : '$0.00'}</strong>
            </div>
          </div>
        </div>

        <div className="withdraw-field">
          <label htmlFor="withdraw-network">
            <Network size={16} />
            Withdrawal Network
          </label>
          <select
            id="withdraw-network"
            value={network}
            onChange={(event) => setNetwork(event.target.value)}
          >
            {networks[currency].map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <small>Make sure the selected network matches your receiving wallet.</small>
        </div>

        <div className="withdraw-field">
          <label htmlFor="withdraw-address">
            <Wallet size={16} />
            Receiving Wallet Address
          </label>
          <input
            id="withdraw-address"
            type="text"
            placeholder={`Enter your ${currency} wallet address`}
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            autoComplete="off"
          />
        </div>

        <div className="withdraw-field">
          <label htmlFor="withdraw-amount">
            <ArrowUpRight size={16} />
            Withdrawal Amount
          </label>
          <div className="withdraw-amount-input">
            <input
              id="withdraw-amount"
              type="number"
              min="0"
              max={availableUsd}
              step="any"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
            <span>USD</span>
            <button
              type="button"
              disabled={availableUsd <= 0 || pricesLoading}
              onClick={() => setAmount(availableUsd.toFixed(2))}
            >
              MAX
            </button>
          </div>
          <div className="withdraw-amount-info">
            <span>Available: {pricesLoading || price <= 0 ? '$0.00' : formatUsd(availableUsd)}</span>
            <strong>
              {Number.isFinite(numericAmount) && numericAmount > 0 ? formatUsd(numericAmount) : '$0.00'}
            </strong>
          </div>
        </div>

        <button
          type="button"
          className="withdraw-submit-button"
          disabled={!canWithdraw}
          onClick={handleWithdraw}
        >
          <ArrowUpRight size={19} />
          Request Withdrawal
        </button>

        <div className="withdraw-warning">
          <AlertCircle size={18} />
          <p>
            Service not connected. No cryptocurrency will be transferred.
            Real withdrawals require a connected and verified payment backend.
          </p>
        </div>
      </section>

      <div className="withdraw-security-note">
        <ShieldCheck size={19} />
        <div>
          <strong>Security reminder</strong>
          <p>Always double-check your wallet address and selected network.</p>
        </div>
      </div>
    </div>
  )
}

/* =========================
   MAIN APP
========================= */

function HomePage({ onGames, onOpenGame, favorites, onToggleFavorite }: {
  onGames: () => void
  onOpenGame: (game: Game) => void
  favorites: string[]
  onToggleFavorite: (name: string) => void
}) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All Games')
  const search = query.trim().toLocaleLowerCase()
  const sections = [
    { title: 'Popular Games', games: games.filter((game) => game.popular) },
    { title: 'New in Catalog', games: games.filter((game) => game.isNew) },
    { title: 'More Games', games: games.filter((game) => !game.popular && !game.isNew) },
  ]
  const matching = games.filter((game) =>
    game.name.toLocaleLowerCase().includes(search) &&
    (filter === 'All Games' || (filter === 'Popular' && game.popular) ||
      (filter === 'New' && game.isNew) || (filter === 'Favorites' && favorites.includes(game.name)))
  )
  const visible = search || filter !== 'All Games'
    ? [{ title: search ? 'Search Results' : filter, games: matching }] : sections
  return (
    <div className="home-page">
      <section className="hero">
        <img className="hero-image" src="/hero.png" alt="" />
        <div className="hero-content">
          <h1>HABE <span>CASINO</span></h1>
          <p>Explore the game catalog and account information</p>
          <button className="play-button" onClick={onGames}>Explore Games <ArrowRight size={17} /></button>
        </div>
      </section>
      <div className="home-search">
        <Search size={19} aria-hidden="true" />
        <input type="search" aria-label="Search games by name" placeholder="Search games by name"
          value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div className="home-filters" aria-label="Game categories">
        {['All Games', 'Popular', 'New', 'Favorites'].map((category) => (
          <button key={category} type="button" aria-pressed={filter === category}
            className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>{category}</button>
        ))}
      </div>
      {visible.map((section) => (
        <section className="games-section" key={section.title}>
          <div className="section-heading">
            <h2>{section.title}</h2>
            <button className="view-all" onClick={onGames}>View All <ArrowRight size={17} /></button>
          </div>
          {section.games.length ? (
            <div className="game-grid">
              {section.games.map((game) => {
                const isFavorite = favorites.includes(game.name)
                return (
                  <article className="home-card-wrap" key={game.name}>
                    <button className="game-card" onClick={() => onOpenGame(game)}>
                      <div className="game-art">
                        <GameCover game={game} />
                        <div className="game-art-gradient" />
                        <span className="game-category">{game.category}</span>
                      </div>
                      <div className="game-details">
                        <div className="home-card-text"><h3>{game.name}</h3><p>{game.provider}</p></div>
                        <ArrowRight size={16} className="game-arrow" />
                      </div>
                    </button>
                    <button type="button" className={'home-favorite' + (isFavorite ? ' active' : '')}
                      aria-label={(isFavorite ? 'Remove from favorites: ' : 'Add to favorites: ') + game.name}
                      aria-pressed={isFavorite} onClick={() => onToggleFavorite(game.name)}>
                      <Heart size={17} fill={isFavorite ? 'currentColor' : 'none'} />
                    </button>
                  </article>
                )
              })}
            </div>
          ) : <p className="home-search-empty" role="status">
            {filter === 'Favorites' && !search ? 'Your favorites will appear here.' : 'No games found.'}
          </p>}
        </section>
      ))}
    </div>
  )
}


function App() {
  const [activePage, setActivePage] = useState('Home')
  const [activeGame, setActiveGame] = useState<Game | null>(null)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem('habe-favorites') || '[]')
      return Array.isArray(stored) ? stored.filter((name): name is string =>
        typeof name === 'string' && games.some((game) => game.name === name)) : []
    } catch {
      return []
    }
  })
  const [gameFrameLoading, setGameFrameLoading] = useState(true)

  useEffect(() => {
    try {
      localStorage.setItem('habe-favorites', JSON.stringify(favorites))
    } catch {
      // Favorites remain available for this session.
    }
  }, [favorites])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const gameFrameRef = useRef<HTMLDivElement>(null)
  const [isGameFullscreen, setIsGameFullscreen] = useState(false)
  const [isGameExpanded, setIsGameExpanded] = useState(false)

  useEffect(() => {
    if (!isGameExpanded) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsGameExpanded(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isGameExpanded])

  useEffect(() => {
    const syncFullscreen = () => setIsGameFullscreen(Boolean(gameFrameRef.current && document.fullscreenElement === gameFrameRef.current))
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('USDT')
  const [walletOpen, setWalletOpen] = useState(false)
  const [depositOpen, setDepositOpen] = useState(false)

  const [prices, setPrices] = useState<Record<Currency, number>>({
    BTC: 0,
    ETH: 0,
    SOL: 0,
    USDT: 1,
    XRP: 0,
  })

  const [pricesLoading, setPricesLoading] = useState(true)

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

  useEffect(() => {
    let cancelled = false

    const loadPrices = async () => {
      try {
        const response = await fetch(
          'https://api.coincap.io/v2/assets?ids=bitcoin,ethereum,solana,tether,xrp'
        )

        if (!response.ok) {
          throw new Error('Price service unavailable')
        }

        const result = await response.json()

        const updatedPrices: Record<Currency, number> = {
          BTC: 0,
          ETH: 0,
          SOL: 0,
          USDT: 1,
          XRP: 0,
        }

        const idToCurrency: Record<string, Currency> = {
          bitcoin: 'BTC',
          ethereum: 'ETH',
          solana: 'SOL',
          tether: 'USDT',
          xrp: 'XRP',
        }

        for (const asset of result.data || []) {
          const code = idToCurrency[asset.id]
          if (code) {
            updatedPrices[code] = Number(asset.priceUsd)
          }
        }

        if (!cancelled) {
          setPrices(updatedPrices)
          setPricesLoading(false)
        }
      } catch {
        if (!cancelled) {
          setPricesLoading(false)
        }
      }
    }

    loadPrices()

    const interval = window.setInterval(loadPrices, 60000)

    return () => {
      cancelled = true
      window.clearInterval(interval)
    }
  }, [])

  const openFullscreen = async () => {
    if (isGameExpanded) {
      setIsGameExpanded(false)
      return
    }
    try {
      if (document.fullscreenElement === gameFrameRef.current && document.fullscreenElement) {
        await document.exitFullscreen()
        return
      }
      if (!gameFrameRef.current?.requestFullscreen) throw new Error('Fullscreen unavailable')
      await gameFrameRef.current.requestFullscreen()
    } catch {
      setIsGameExpanded(true)
    }
  }

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2500)
  }

  const selectPage = (page: string) => {
    setWalletOpen(false)
    setActivePage(page)
    setActiveGame(null)
    setMobileMenuOpen(false)

    if (
      page === 'Bonuses' ||
      page === 'Home' ||
      page === 'Games' ||
      page === 'VIP Club' ||
      page === 'Referral' ||
      page === 'Wallet'
    ) {
      setNotice('')
    } else {
      showNotice(`${page} — раздел находится в разработке`)
    }
  }

  const openGame = (game: Game) => {
    setGameFrameLoading(true)
    setActiveGame(game)
    setActivePage('Games')
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleFavorite = (gameName: string) => {
    setFavorites((previous) =>
      previous.includes(gameName)
        ? previous.filter((name) => name !== gameName)
        : [...previous, gameName]
    )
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

    showNotice(`${formatCrypto(amount)} ${currency} transferred (preview)`)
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

  const isBonusesPage = activePage === 'Bonuses'
  const isVipPage = activePage === 'VIP Club'
  const isReferralPage = activePage === 'Referral'
  const isWalletPage = activePage === 'Wallet'
  const isGamesPage = activePage === 'Games'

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
            <div className="wallet-selector-wrap">
              <button
                className="balance-pill"
                onClick={() => setWalletOpen(!walletOpen)}
                aria-expanded={walletOpen}
              >
                <CryptoIcon currency={selectedCurrency} size={21} />
                <strong>
                  {formatUsd(
                    mainBalances[selectedCurrency] *
                    (prices[selectedCurrency] > 0 ? prices[selectedCurrency] : 0)
                  )}
                </strong>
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
                        {formatUsd(
                          mainBalances[currency.code] *
                          (prices[currency.code] > 0 ? prices[currency.code] : 0)
                        )}
                      </span>
                    </button>
                  ))}

                  <div className="wallet-dropdown-footer">
                    Preview balances · Virtual funds
                  </div>
                </div>
              )}
            </div>

            <button
              className="add-coins"
              aria-label="Add balance"
              onClick={() => {
                setWalletOpen(false)
                setDepositOpen(true)
              }}
            >
              <Plus size={21} />
            </button>
          </div>
        </header>

        <main className="main">
          {activeGame ? (
            <div className="game-detail-page">
              <div className="game-detail-top">
                <button
                  className="game-detail-back"
                  onClick={() => {
                    setActiveGame(null)
                    setActivePage('Games')
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  <ArrowRight size={16} className="game-back-arrow" /> Back to Games
                </button>

                <div className="game-detail-title">
                  <div className="game-detail-heading">
                    <h1>{activeGame.name}</h1>
                    <div className="game-detail-meta">
                      <span className="game-detail-provider">{activeGame.provider}</span>
                      <span className={`game-availability ${activeGame.playable ? 'available' : ''}`}>
                        <span />{activeGame.playable ? 'Free play' : 'Coming soon'}
                      </span>
                    </div>
                  </div>
                  <button type="button" className={`game-detail-favorite ${favorites.includes(activeGame.name) ? 'selected' : ''}`}
                    aria-label="Toggle favorite" aria-pressed={favorites.includes(activeGame.name)}
                    onClick={() => toggleFavorite(activeGame.name)}>
                    <Heart size={18} fill={favorites.includes(activeGame.name) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

              {activeGame.playable ? (
                <>
                  <div className={`game-detail-frame ${isGameExpanded ? 'expanded' : ''}`} ref={gameFrameRef}>
                    <div className="game-frame-header">
                      <span>{activeGame.name}</span>
                      <button type="button" onClick={openFullscreen}
                        aria-label={isGameFullscreen || isGameExpanded ? 'Exit fullscreen' : 'Enter fullscreen'}
                        title={isGameFullscreen || isGameExpanded ? 'Exit fullscreen' : 'Fullscreen'}>
                        {isGameFullscreen || isGameExpanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
                        <span>{isGameFullscreen || isGameExpanded ? 'Exit fullscreen' : 'Fullscreen'}</span>
                      </button>
                    </div>
                    <div className="game-frame-content">
                      {gameFrameLoading && <div className="game-frame-loading" role="status">
                        <span className="loading-spinner" /> Loading game window
                      </div>}
                      <iframe
                        onLoad={() => setGameFrameLoading(false)}
                      src="https://www.demoslot.com/embed/gates-of-olympus/?key=dsk_vhr4c57h7tmzk2g3qfffx3oz&lang=en&autoplay=1"
                      title="Gates of Olympus"
                      allow="fullscreen; autoplay"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </div>

                  <p className="slot-credit">
                    Free play by{' '}
                    <a
                      href="https://www.demoslot.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      DemoSlot
                    </a>
                  </p>
                </>
              ) : (
                <div className="game-coming-soon">
                  <img className="game-coming-soon-cover" src={activeGame.image} alt="" />
                  <div className="game-coming-soon-icon">
                    <Gamepad2 size={34} />
                  </div>
                  <h2>{activeGame.name}</h2>
                  <p>
                    This game is being prepared for the HABE CASINO platform.
                    It will become available as soon as the game provider is
                    connected.
                  </p>
                  <span className="game-coming-soon-label">COMING SOON</span>
                </div>
              )}
            </div>
          ) : isBonusesPage ? (
            <BonusesPage />
          ) : isGamesPage ? (
            <GamesPage
              onOpenGame={openGame}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          ) : isWalletPage ? (
            <WalletPage currency={selectedCurrency} onCurrencyChange={setSelectedCurrency}
              balances={mainBalances} prices={prices} pricesLoading={pricesLoading}
              showNotice={showNotice} />
          ) : isVipPage ? (
            <VipClub />
          ) : isReferralPage ? (
            <ReferralPage
              referralBalances={referralBalances}
              onTransfer={transferReferralBalance}
              showNotice={showNotice}
            />
          ) : (
            <HomePage onGames={() => selectPage('Games')} onOpenGame={openGame} favorites={favorites} onToggleFavorite={toggleFavorite} />
          )}
        </main>

        <nav className="bottom-nav">
          {[
            { name: 'Home', icon: Home },
            { name: 'Games', icon: Gamepad2 },
            { name: 'Bonuses', icon: Gift },
            { name: 'Referral', icon: Users },
            { name: 'VIP Club', icon: Crown },
            { name: 'Wallet', icon: Wallet },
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

      {depositOpen && (
        <DepositModal
          initialCurrency={selectedCurrency}
          onClose={() => setDepositOpen(false)}
          showNotice={showNotice}
        />
      )}

      {notice && (
        <div className={`toast ${/could not|unavailable|not connected|not sent|insufficient|valid|fill/i.test(notice) ? 'toast-error' : /copied|transferred|activated/i.test(notice) ? 'toast-success' : 'toast-info'}`} role="status">
          {/could not|unavailable|not connected|not sent|insufficient|valid|fill/i.test(notice) ? <AlertCircle size={18} /> : /copied|transferred|activated/i.test(notice) ? <Check size={18} /> : <NoticeSparkles size={18} />}
          <span>{notice}</span>
        </div>
      )}
    </div>
  )
}

export default App
