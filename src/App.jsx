import { useEffect, useRef, useState } from 'react'
import './App.css'

const rooms = [
  {
    name: 'Chambre Patio',
    detail: 'Un cocon lumineux ouvert sur le patio',
    price: 'À partir de 120 €',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=85',
    label: '25 m² · 2 personnes',
  },
  {
    name: 'Suite Jardin',
    detail: 'Le calme d’un jardin rien que pour vous',
    price: 'À partir de 180 €',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85',
    label: '42 m² · 2 personnes',
  },
  {
    name: 'Suite Salma',
    detail: 'L’expérience la plus généreuse de la maison',
    price: 'À partir de 260 €',
    image:
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1100&q=85',
    label: '58 m² · 3 personnes',
  },
]

const gallery = [
  {
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
    alt: 'Salon chaleureux aux matières naturelles',
  },
  {
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
    alt: 'Espace de vie ouvert sur le jardin',
  },
  {
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85',
    alt: 'Architecture élégante et lumineuse',
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

function LoadingScreen({ isExiting }) {
  return (
    <div
      className={`loading-screen${isExiting ? ' is-exiting' : ''}`}
      role="status"
      aria-label="Chargement d’Event Pro"
    >
      <div className="loader-halo" aria-hidden="true" />
      <svg className="loader-ring" viewBox="0 0 240 240" aria-hidden="true">
        <circle cx="120" cy="120" r="110" />
      </svg>
      <div className="loader-core">
        <span className="loader-overline">L’ART DE RECEVOIR</span>
        <p className="loader-wordmark">EVENT <span>PRO</span></p>
        <span className="loader-caption">PRÉPARATION DE VOTRE EXPÉRIENCE</span>
      </div>
      <span className="loader-spark" aria-hidden="true" />
    </div>
  )
}

function WelcomePopup({ onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialog) return

      const focusable = dialog.querySelectorAll('button, a[href]')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    dialog?.querySelector('button, a[href]')?.focus()
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      previousFocus?.focus?.()
    }
  }, [onClose])

  return (
    <div
      className="welcome-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="welcome-card"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        tabIndex={-1}
      >
        <button className="welcome-close" type="button" onClick={onClose} aria-label="Fermer la fenêtre">
          <span />
          <span />
        </button>
        <span className="welcome-kicker">Bienvenue dans notre univers</span>
        <p className="welcome-title" id="welcome-title">EVENT <em>PRO</em></p>
        <span className="welcome-divider" aria-hidden="true"><i /></span>
        <p className="welcome-copy">
          Les plus beaux moments commencent par une belle rencontre.
          Entrez et imaginons la suite ensemble.
        </p>
        <a className="button button-dark welcome-action" href="#accueil" onClick={onClose}>
          Découvrir le site <ArrowIcon />
        </a>
        <span className="welcome-signature">L’ART DE RECEVOIR</span>
      </section>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [requestMessage, setRequestMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadingExiting, setLoadingExiting] = useState(false)
  const [welcomeOpen, setWelcomeOpen] = useState(false)

  useEffect(() => {
    function showWelcomeOnce() {
      if (window.localStorage.getItem('event-pro-welcome-seen') === 'true') return
      window.localStorage.setItem('event-pro-welcome-seen', 'true')
      setWelcomeOpen(true)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const reducedMotionTimer = window.setTimeout(() => {
        setLoading(false)
        showWelcomeOnce()
      }, 0)
      return () => window.clearTimeout(reducedMotionTimer)
    }

    const exitTimer = window.setTimeout(() => setLoadingExiting(true), 7600)
    const hideTimer = window.setTimeout(() => {
      setLoading(false)
      showWelcomeOnce()
    }, 8000)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    document.documentElement.classList.add('has-reveal')
    document.querySelectorAll('[data-reveal]').forEach((element) => {
      revealObserver.observe(element)
    })

    return () => {
      revealObserver.disconnect()
      document.documentElement.classList.remove('has-reveal')
    }
  }, [])

  function handleBooking(event) {
    event.preventDefault()
    setRequestMessage(
      'Aucune réservation n’a été transmise : les coordonnées de l’hôtel et le service de réservation restent à configurer.',
    )
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <main>
      {loading && <LoadingScreen isExiting={loadingExiting} />}
      {welcomeOpen && <WelcomePopup onClose={() => setWelcomeOpen(false)} />}
      <div className="announcement">
        <span>Une parenthèse de douceur, à votre rythme</span>
        <a href="#contact">Nous contacter <span aria-hidden="true">↗</span></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="Hôtel Salma, accueil">
          <img className="brand-mark" src="/salma-mark.svg" alt="" />
          <span className="brand-name">salma<span>maison d’hôtes</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <a href="#maison" onClick={closeMenu}>La maison</a>
          <a href="#chambres" onClick={closeMenu}>Nos chambres</a>
          <a href="#experiences" onClick={closeMenu}>Expériences</a>
          <a href="#galerie" onClick={closeMenu}>Galerie</a>
          <a className="nav-book" href="#reservation" onClick={closeMenu}>
            Réserver <ArrowIcon />
          </a>
        </nav>
      </header>

      <section className="hero" id="accueil">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=90"
          alt="Une maison d’hôtes baignée de lumière, ouverte sur son jardin"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow light-eyebrow"><span /> Bienvenue chez vous</p>
          <h1>Le goût des<br /><em>jours heureux.</em></h1>
          <p className="hero-copy">
            Une maison singulière, des attentions sincères et le plaisir
            de prendre le temps.
          </p>
          <a className="button button-light" href="#maison">
            Découvrir la maison <ArrowIcon />
          </a>
        </div>
        <div className="hero-caption">
          <span>Une maison à part</span>
          <span>Hôtel Salma · Maison d’hôtes</span>
        </div>
        <a className="scroll-cue" href="#maison" aria-label="Faire défiler la page">
          <span />
        </a>
      </section>

      <section className="booking-wrap" id="reservation" data-reveal="up">
        <form className="booking-bar" onSubmit={handleBooking}>
          <label className="booking-field">
            <span>Arrivée</span>
            <input aria-label="Date d’arrivée" type="date" required />
          </label>
          <label className="booking-field">
            <span>Départ</span>
            <input aria-label="Date de départ" type="date" required />
          </label>
          <label className="booking-field guests-field">
            <span>Voyageurs</span>
            <select aria-label="Nombre de voyageurs" defaultValue="2">
              <option value="1">1 voyageur</option>
              <option value="2">2 voyageurs</option>
              <option value="3">3 voyageurs</option>
              <option value="4">4 voyageurs</option>
            </select>
          </label>
          <button className="button button-dark booking-submit" type="submit">
            Demander une disponibilité <ArrowIcon />
          </button>
        </form>
        {requestMessage && (
          <p className="booking-message" role="status">{requestMessage}</p>
        )}
      </section>

      <section className="intro section-pad" id="maison" data-reveal="up">
        <div className="intro-side">
          <p className="eyebrow"><span /> L’esprit Salma</p>
          <span className="intro-index">01 — 04</span>
        </div>
        <div className="intro-main">
          <h2>Il y a des lieux<br />qui font <em>du bien.</em></h2>
          <div className="intro-bottom">
            <p>
              Salma est une maison pensée comme une respiration. On y vient
              pour se retrouver, savourer les petits riens et se sentir
              immédiatement à sa place.
            </p>
            <a className="text-link" href="#experiences">
              L’art de recevoir <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="intro-image">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
            alt="Un salon convivial aux tons naturels"
          />
          <span className="image-note">La maison, tout simplement.</span>
        </div>
      </section>

      <section className="rooms section-pad" id="chambres">
        <div className="section-heading">
          <div data-reveal="up">
            <p className="eyebrow"><span /> Votre refuge</p>
            <h2>Des nuits <em>à part.</em></h2>
          </div>
          <p className="section-description">
            Des matières douces, une lumière apaisante et tout le confort
            nécessaire pour ralentir.
          </p>
        </div>
        <div className="room-grid">
          {rooms.map((room, index) => (
            <article className={`room-card room-card-${index + 1}`} key={room.name} data-reveal="up">
              <a className="room-image" href="#reservation" aria-label={`Demander une disponibilité pour ${room.name}`}>
                <img src={room.image} alt={room.name} loading="lazy" />
                <span className="room-number">0{index + 1}</span>
                <span className="room-arrow"><ArrowIcon /></span>
              </a>
              <div className="room-meta">{room.label}</div>
              <div className="room-title-row">
                <div>
                  <h3>{room.name}</h3>
                  <p>{room.detail}</p>
                </div>
                <span className="room-price">{room.price}<small> / nuit</small></span>
              </div>
            </article>
          ))}
        </div>
        <p className="price-note">Chambres, capacités et tarifs présentés à titre indicatif ; à confirmer selon les informations de l’hôtel.</p>
      </section>

      <section className="quote-band" data-reveal="up">
        <div className="quote-decoration" aria-hidden="true">“</div>
        <p>« On arrive en voyageur.<br />On repart un peu <em>de la famille.</em> »</p>
        <span>La promesse Salma</span>
      </section>

      <section className="experiences section-pad" id="experiences">
        <div className="experiences-photo" data-reveal="left">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
            alt="Un coin de détente ouvert sur la végétation"
            loading="lazy"
          />
          <div className="photo-stamp"><span>Le bonheur</span><strong>est ici</strong><span>et maintenant</span></div>
        </div>
        <div className="experiences-copy" data-reveal="right">
          <p className="eyebrow"><span /> Les petits plus</p>
          <h2>À chacun<br />son <em>tempo.</em></h2>
          <p className="experience-lead">
            À Salma, les journées se dessinent sans programme. Juste l’envie
            de profiter, et quelques belles façons de le faire.
          </p>
          <ul className="experience-list">
            <li><span>01</span><div><strong>La table de la maison</strong><p>Une cuisine généreuse, inspirée par les saisons.</p></div><span className="list-plus">+</span></li>
            <li><span>02</span><div><strong>Le jardin tranquille</strong><p>Un coin d’ombre pour lire, rêver ou ne rien faire.</p></div><span className="list-plus">+</span></li>
            <li><span>03</span><div><strong>Les attentions Salma</strong><p>De bons conseils et de petites surprises, toujours.</p></div><span className="list-plus">+</span></li>
          </ul>
        </div>
      </section>

      <section className="gallery section-pad" id="galerie">
        <div className="section-heading gallery-heading">
          <div data-reveal="up">
            <p className="eyebrow"><span /> Un aperçu de la maison</p>
            <h2>Les beaux <em>instants.</em></h2>
          </div>
          <p className="section-description">Chaque détail raconte une histoire. Voici quelques pages de la nôtre.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <figure className={`gallery-item gallery-item-${index + 1}`} key={item.alt} data-reveal="up">
              <img src={item.image} alt={item.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="testimonial" data-reveal="up">
        <div className="testimonial-inner">
          <p className="eyebrow light-eyebrow"><span /> L’expérience Salma</p>
          <blockquote>
            « Un accueil généreux, des espaces où respirer et cette impression
            rare d’être exactement à sa place. »
          </blockquote>
          <div className="guest-name">La promesse d’une maison pensée pour vous</div>
        </div>
      </section>

      <section className="closing section-pad" data-reveal="up">
        <p className="eyebrow"><span /> On vous garde une place ?</p>
        <h2>Votre histoire<br />commence <em>ici.</em></h2>
        <a className="button button-dark" href="#reservation">
          Préparer mon séjour <ArrowIcon />
        </a>
        <p className="closing-note">Une question avant de venir ? <a href="#contact">Écrivez-nous</a>, nous serons ravis d’échanger.</p>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand brand-footer" href="#accueil">
              <img className="brand-mark" src="/salma-mark.svg" alt="" />
              <span className="brand-name">salma<span>maison d’hôtes</span></span>
            </a>
            <p>Un lieu à vivre, des instants à garder.</p>
          </div>
          <div className="footer-column">
            <span className="footer-label">Explorer</span>
            <a href="#maison">La maison</a>
            <a href="#chambres">Les chambres</a>
            <a href="#experiences">Les expériences</a>
          </div>
          <div className="footer-column">
            <span className="footer-label">Nous trouver</span>
            <span>Hôtel Salma</span>
            <span>Adresse à renseigner</span>
            <span>Coordonnées à renseigner</span>
          </div>
          <div className="footer-column">
            <span className="footer-label">Restons en contact</span>
            <a href="#reservation">Réserver un séjour <ArrowIcon /></a>
            <span>Réseaux sociaux à renseigner</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Hôtel Salma</span>
          <span>Fait avec soin, pour les beaux jours.</span>
          <a href="#accueil">Retour en haut ↑</a>
        </div>
      </footer>
    </main>
  )
}

export default App
