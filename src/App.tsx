import { useState, useEffect, useRef } from 'react'
import aboutDoctorImg from '../public/about-doctor.png'
import menuBgImg from '../public/bc3abd2c-7eba-4395-b0e7-f128fb704f2c.png'

const NAV_LINKS = ['Home', 'About', 'Services', 'Doctors', 'Gallery', 'Contact']

const NAV_COLUMNS = [
  {
    section: 'Hospital',
    links: ['About Us', 'Our Story', 'Vision & Mission'],
  },
  {
    section: 'Services',
    links: ['Maternity Care', 'Pregnancy Care', 'Gynecology', 'Fertility', 'Neonatal Care'],
  },
  {
    section: 'Doctors',
    links: ['Our Specialists', 'Book Consultation'],
  },
  {
    section: 'Gallery',
    links: ['Photos', 'Videos'],
  },
  {
    section: 'Contact',
    links: ['Location', 'Appointment', 'Emergency'],
  },
]

function LogoMark({ light, dark }: { light?: boolean; dark?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
        <circle cx="17" cy="17" r="17" fill={light ? 'rgba(100,40,20,0.12)' : 'rgba(210,175,160,0.18)'} />
        <path
          d="M17 26c0 0-9-5.5-9-11a9 9 0 0 1 18 0c0 5.5-9 11-9 11z"
          fill={light ? '#7a3020' : '#c4897a'}
          opacity="0.85"
        />
        <path
          d="M17 26c0 0-5-4.5-5-9a5 5 0 0 1 10 0c0 4.5-5 9-5 9z"
          fill={light ? '#c4705a' : '#e8b4a8'}
        />
      </svg>
      <div>
        <div style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: 17,
          fontWeight: 400,
          letterSpacing: '-0.01em',
          lineHeight: 1.1,
          color: dark ? '#000000' : light ? '#ffffff' : '#2e1e18',
        }}>
          Guru Shree
        </div>
        <div style={{
          fontFamily: "'Jost', system-ui, sans-serif",
          fontSize: 9.5,
          letterSpacing: '0.2em',
          textTransform: 'uppercase' as const,
          color: dark ? '#000000' : light ? 'rgba(255,255,255,0.75)' : '#9a7060',
          marginTop: 1,
        }}>
          Hospital
        </div>
      </div>
    </div>
  )
}

function OverlayMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Background: image with dark overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${menuBgImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(160deg, rgba(18,10,7,0.65) 0%, rgba(28,14,10,0.68) 60%, rgba(38,20,14,0.65) 100%)',
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* Subtle warm texture vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 80% 70% at 50% 100%, rgba(160,90,60,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Top bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(28px, 6vw, 72px)',
          height: 84,
          borderBottom: '1px solid rgba(255,220,200,0.07)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            opacity: open ? 1 : 0,
            transform: open ? 'translateY(0)' : 'translateY(-10px)',
            transition: 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s',
          }}
        >
          <LogoMark light />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '8px 4px',
            opacity: open ? 1 : 0,
            transform: open ? 'translateY(0)' : 'translateY(-10px)',
            transition: 'opacity 0.5s ease 0.15s, transform 0.5s ease 0.15s',
          }}
        >
          <span style={{
            fontFamily: "'Jost', system-ui, sans-serif",
            fontSize: 10,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.7)',
          }}>
            Close
          </span>
          {/* Animated × */}
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              border: '1px solid rgba(220,190,170,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'border-color 0.25s, background 0.25s',
            }}
            onMouseEnter={e => {
              ;(e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(220,170,150,0.5)'
              ;(e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.05)'
            }}
            onMouseLeave={e => {
              ;(e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(220,190,170,0.2)'
              ;(e.currentTarget as HTMLDivElement).style.background = 'transparent'
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="rgba(230,200,180,0.8)" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>
        </button>
      </div>

      {/* Nav columns */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          padding: 'clamp(40px, 6vh, 80px) clamp(28px, 6vw, 72px)',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 'clamp(32px, 4vw, 64px)',
            width: '100%',
            maxWidth: 1100,
          }}
        >
          {NAV_COLUMNS.map((col, ci) => (
            <div
              key={col.section}
              style={{
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(28px)',
                transition: `opacity 0.6s ease ${ci * 0.07 + 0.18}s, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${ci * 0.07 + 0.18}s`,
              }}
            >
              {/* Section heading */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontSize: 'clamp(22px, 2.8vw, 36px)',
                  fontWeight: 400,
                  letterSpacing: '-0.02em',
                  color: '#ffffff',
                  margin: 0,
                  lineHeight: 1.1,
                }}>
                  {col.section}
                </h3>
                {/* Thin divider */}
                <div style={{
                  marginTop: 16,
                  height: 1,
                  background: 'linear-gradient(to right, rgba(220,175,155,0.35), rgba(220,175,155,0.06))',
                }} />
              </div>

              {/* Links */}
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 0 }}>
                {col.links.map((link, li) => (
                  <li key={link} style={{
                    opacity: open ? 1 : 0,
                    transform: open ? 'translateY(0)' : 'translateY(14px)',
                    transition: `opacity 0.5s ease ${ci * 0.07 + li * 0.04 + 0.28}s, transform 0.5s ease ${ci * 0.07 + li * 0.04 + 0.28}s`,
                  }}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={onClose}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '9px 0',
                        textDecoration: 'none',
                        fontFamily: "'Jost', system-ui, sans-serif",
                        fontWeight: 300,
                        fontSize: 'clamp(13px, 1.2vw, 15px)',
                        letterSpacing: '0.03em',
                        color: 'rgba(255,255,255,0.9)',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                        transition: 'color 0.22s ease, gap 0.25s ease',
                      }}
                      onMouseEnter={e => {
                        const a = e.currentTarget as HTMLAnchorElement
                        a.style.color = '#ffffff'
                        a.style.gap = '14px'
                      }}
                      onMouseLeave={e => {
                        const a = e.currentTarget as HTMLAnchorElement
                        a.style.color = 'rgba(255,255,255,0.9)'
                        a.style.gap = '8px'
                      }}
                    >
                      {/* Dash accent */}
                      <span style={{
                        display: 'block',
                        width: 12,
                        height: 1,
                        background: 'rgba(200,150,120,0.45)',
                        flexShrink: 0,
                        transition: 'width 0.25s ease',
                      }} />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          borderTop: '1px solid rgba(255,220,200,0.07)',
          padding: 'clamp(20px, 3vh, 32px) clamp(28px, 6vw, 72px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          flexShrink: 0,
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.6s ease 0.55s, transform 0.6s ease 0.55s',
        }}
      >
        <div style={{ display: 'flex', gap: 'clamp(24px, 4vw, 56px)', flexWrap: 'wrap' }}>
          {['Emergency: 108', 'Mon–Sat 8am–7pm', 'gurushreedevi.com'].map(txt => (
            <span key={txt} style={{
              fontFamily: "'Jost', system-ui, sans-serif",
              fontSize: 11,
              letterSpacing: '0.12em',
              color: 'rgba(255,255,255,0.6)',
            }}>
              {txt}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          onClick={onClose}
          style={{
            fontFamily: "'Jost', system-ui, sans-serif",
            fontWeight: 500,
            fontSize: 12,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            color: '#2e1810',
            background: 'linear-gradient(135deg, #e8b49a 0%, #d49478 100%)',
            borderRadius: 50,
            padding: '13px 36px',
            boxShadow: '0 8px 28px rgba(200,130,90,0.25)',
            transition: 'transform 0.22s ease, box-shadow 0.22s ease',
          }}
          onMouseEnter={e => {
            ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)'
            ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 12px 36px rgba(200,130,90,0.38)'
          }}
          onMouseLeave={e => {
            ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)'
            ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 28px rgba(200,130,90,0.25)'
          }}
        >
          Book Appointment
        </a>
      </div>
    </div>
  )
}

const HERO_IMG = 'https://images.unsplash.com/photo-1583710457367-47de0ea21fef?w=2000&h=1200&fit=crop&auto=format&q=90'
const ABOUT_IMG = 'https://images.unsplash.com/photo-1741900460437-99811b6d938f?w=900&h=1100&fit=crop&auto=format&q=85'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuMounted, setMenuMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [heroVisible, setHeroVisible] = useState(true)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      if (heroRef.current) {
        const vh = window.innerHeight
        setHeroVisible(window.scrollY < vh * 0.8)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openMenu = () => {
    setMenuMounted(true)
    requestAnimationFrame(() => setTimeout(() => setMenuOpen(true), 10))
  }

  const closeMenu = () => {
    setMenuOpen(false)
    setTimeout(() => setMenuMounted(false), 420)
  }

  return (
    <div style={{ fontFamily: "'Jost', system-ui, sans-serif", background: '#faf6f1' }}>

      {/* ════ NAVBAR ════════════════════════════════════════ */}
      <header
        style={{
          position: 'fixed',
          inset: '0 0 auto',
          zIndex: 60,
          padding: '0 clamp(20px, 5vw, 64px)',
          height: 80,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'background 0.6s ease, box-shadow 0.6s ease',
          background: scrolled
            ? 'rgba(250,246,241,0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          boxShadow: scrolled ? '0 1px 0 rgba(180,150,130,0.12)' : 'none',
        }}
      >
        {/* Logo */}
        <LogoMark light={!scrolled} />

        {/* Hamburger */}
        <button
          onClick={openMenu}
          aria-label="Open menu"
          style={{
            background: scrolled ? 'rgba(210,180,165,0.15)' : 'rgba(255,255,255,0.1)',
            border: `1px solid ${scrolled ? 'rgba(210,180,165,0.3)' : 'rgba(255,255,255,0.2)'}`,
            borderRadius: 10,
            cursor: 'pointer',
            padding: '10px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4.5,
            transition: 'background 0.3s, border-color 0.3s',
          }}
        >
          {[28, 20, 28].map((w, i) => (
            <span
              key={i}
              style={{
                display: 'block',
                width: w,
                height: 1.5,
                borderRadius: 2,
                background: scrolled ? '#5c3a2e' : 'rgba(255,248,242,0.9)',
                transition: 'background 0.5s',
              }}
            />
          ))}
        </button>
      </header>

      {/* ════ FULL-SCREEN OVERLAY MENU ══════════════════════ */}
      {menuMounted && <OverlayMenu open={menuOpen} onClose={closeMenu} />}

      {/* ════ STICKY HERO ════════════════════════════════════ */}
      <div
        ref={heroRef}
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          zIndex: 1,
          overflow: 'hidden',
        }}
      >
        {/* Photo */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${HERO_IMG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 15%',
            backgroundColor: '#d4bfb0',
            transform: 'scale(1.04)',
            transformOrigin: 'center top',
          }}
        />

        {/* Cinematic gradient layers */}
        {/* Left-side vignette + text legibility */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(100deg, rgba(18,10,8,0.58) 0%, rgba(18,10,8,0.28) 45%, rgba(0,0,0,0.04) 100%)',
          }}
        />
        {/* Bottom fade */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(12,6,4,0.55) 0%, rgba(12,6,4,0.1) 35%, transparent 60%)',
          }}
        />
        {/* Warm blush halo */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 60% 80% at 8% 55%, rgba(200,130,100,0.1) 0%, transparent 70%)',
          }}
        />

        {/* Content — left-anchored, vertically centred */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '80px clamp(28px, 7vw, 100px) 80px',
            maxWidth: 760,
          }}
        >
          {/* Headline */}
          <h1
            className="animate-fade-up delay-200"
            style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 'clamp(22px, 3.2vw, 46px)',
              fontWeight: 400,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              color: 'rgba(255,250,245,0.97)',
              margin: '0 0 44px',
            }}
          >
            Compassionate Care<br />
            for Every{' '}
            <em
              style={{
                fontStyle: 'italic',
                color: 'rgba(240,200,185,0.92)',
              }}
            >
              Mother
            </em>{' '}
            &amp;{' '}
            <em
              style={{
                fontStyle: 'italic',
                color: 'rgba(240,200,185,0.92)',
              }}
            >
              Baby
            </em>
            <br />
            <span style={{
              display: 'block',
              width: '60%',
              height: 1,
              background: 'rgba(240,200,185,0.45)',
              margin: '18px 0',
            }} />
            <span
              style={{
                fontFamily: "'Jost', system-ui, sans-serif",
                fontSize: 'clamp(13px, 1.4vw, 18px)',
                fontWeight: 300,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,1)',
                fontStyle: 'normal',
              }}
            >
              Compassion Meets Excellence
            </span>
          </h1>

        </div>


      </div>

      {/* ════ CONTENT THAT SLIDES OVER HERO ═══════════════ */}
      <div style={{ position: 'relative', zIndex: 10 }}>

        {/* ── About / Welcome ─────────────────────────────── */}
        <section
          id="about"
          style={{
            background: 'linear-gradient(168deg, #fdf8f3 0%, #faf3ed 55%, #f6ece4 100%)',
            borderRadius: '28px 28px 0 0',
            overflow: 'hidden',
            boxShadow: '0 -24px 80px rgba(100,55,40,0.13)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              minHeight: '80vh',
            }}
          >
            {/* Photo column */}
            <div
              style={{
                position: 'relative',
                minHeight: 480,
                overflow: 'hidden',
                backgroundColor: '#d8c4b8',
              }}
            >
              <img
                src={ABOUT_IMG}
                alt="Pregnant couple holding hands in warm sunlight"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  display: 'block',
                }}
              />
              {/* Gentle right fade into text column */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to right, transparent 60%, rgba(250,243,237,0.85) 100%)',
                }}
              />
            </div>

            {/* Text column */}
            <div
              style={{
                padding: 'clamp(56px, 8vw, 100px) clamp(36px, 6vw, 80px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
                <div style={{ width: 30, height: 1, background: '#c49080' }} />
                <span
                  style={{
                    fontFamily: "'Jost', system-ui, sans-serif",
                    fontSize: 10,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: '#b08070',
                  }}
                >
                  About Us
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontSize: 'clamp(34px, 4vw, 52px)',
                  fontWeight: 400,
                  lineHeight: 1.1,
                  letterSpacing: '-0.022em',
                  color: '#2e1a14',
                  margin: '0 0 24px',
                }}
              >
                A Sanctuary Built<br />
                <em style={{ fontStyle: 'italic', color: '#b87060' }}>for New Life</em>
              </h2>

              <p
                style={{
                  fontFamily: "'Jost', system-ui, sans-serif",
                  fontWeight: 300,
                  fontSize: 16.5,
                  lineHeight: 1.8,
                  color: '#6a4838',
                  margin: '0 0 40px',
                  maxWidth: 440,
                }}
              >
                For over two decades, Guru Shree Hospital has been a place of warmth, expertise,
                and unwavering compassion. Our specialists accompany you through every milestone —
                from your first scan to the moment you hold your child.
              </p>

              <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
                {[
                  { n: '22+', l: 'Years of service' },
                  { n: '15k+', l: 'Healthy births' },
                  { n: '40+', l: 'Expert doctors' },
                ].map(({ n, l }) => (
                  <div key={l}>
                    <div
                      style={{
                        fontFamily: "'DM Serif Display', Georgia, serif",
                        fontSize: 36,
                        color: '#3a2218',
                        lineHeight: 1,
                        marginBottom: 4,
                      }}
                    >
                      {n}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Jost', system-ui, sans-serif",
                        fontSize: 11,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: '#a07060',
                      }}
                    >
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Our Care Journey ───────────────────────────── */}
        <section
          id="services"
          style={{
            background: '#faf6f1',
            padding: 'clamp(64px, 10vw, 120px) clamp(28px, 7vw, 100px)',
          }}
        >
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 30, height: 1, background: '#c49080' }} />
              <span style={{
                fontFamily: "'Jost', system-ui, sans-serif",
                fontSize: 10,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#b08070',
              }}>
                Our Care Journey
              </span>
            </div>

            <h2 style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 'clamp(32px, 3.5vw, 50px)',
              fontWeight: 400,
              color: '#2e1a14',
              margin: '0 0 64px',
              letterSpacing: '-0.02em',
            }}>
              Every Step, <em style={{ fontStyle: 'italic', color: '#b87060' }}>We're With You</em>
            </h2>

            {/* Journey steps */}
            <div style={{ position: 'relative' }}>
              {/* Connecting line */}
              <div style={{
                position: 'absolute',
                top: 36,
                left: 36,
                right: 36,
                height: 2,
                background: 'linear-gradient(to right, #f0c4b8, #e4a898, #d49080, #e4a898, #f0c4b8)',
                borderRadius: 2,
                zIndex: 0,
              }} />

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: 'clamp(12px, 2vw, 24px)',
                position: 'relative',
                zIndex: 1,
              }}>
                {[
                  { step: '01', label: "Women's Wellness", icon: '♀' },
                  { step: '02', label: 'Pregnancy Planning', icon: '🌱' },
                  { step: '03', label: 'Pregnancy Care', icon: '🤰' },
                  { step: '04', label: 'Delivery', icon: '🏥' },
                  { step: '05', label: 'Postnatal Care', icon: '💛' },
                  { step: '06', label: 'Baby Care', icon: '👶' },
                ].map(({ step, label, icon }, i) => (
                  <div
                    key={step}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 16,
                      cursor: 'default',
                    }}
                  >
                    {/* Circle */}
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: '50%',
                        background: i === 2 || i === 3
                          ? 'linear-gradient(135deg, #e8a890 0%, #d4806a 100%)'
                          : 'linear-gradient(135deg, #fdf0ea 0%, #f5d8cc 100%)',
                        border: i === 2 || i === 3
                          ? '2px solid #d4806a'
                          : '2px solid rgba(220,175,155,0.4)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: i === 2 || i === 3
                          ? '0 8px 28px rgba(200,110,80,0.25)'
                          : '0 4px 16px rgba(200,150,130,0.12)',
                        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                        flexShrink: 0,
                      }}
                      onMouseEnter={e => {
                        ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'
                        ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 14px 36px rgba(200,110,80,0.28)'
                      }}
                      onMouseLeave={e => {
                        ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
                        ;(e.currentTarget as HTMLDivElement).style.boxShadow = i === 2 || i === 3
                          ? '0 8px 28px rgba(200,110,80,0.25)'
                          : '0 4px 16px rgba(200,150,130,0.12)'
                      }}
                    >
                      <span style={{ fontSize: 22, lineHeight: 1 }}>{icon}</span>
                      <span style={{
                        fontFamily: "'Jost', system-ui, sans-serif",
                        fontSize: 9,
                        letterSpacing: '0.12em',
                        color: i === 2 || i === 3 ? 'rgba(255,255,255,0.85)' : '#b08070',
                        marginTop: 3,
                      }}>{step}</span>
                    </div>

                    {/* Label */}
                    <div style={{
                      fontFamily: "'Jost', system-ui, sans-serif",
                      fontWeight: i === 2 || i === 3 ? 500 : 300,
                      fontSize: 'clamp(11px, 1.1vw, 13px)',
                      color: i === 2 || i === 3 ? '#2e1a14' : '#7a5040',
                      textAlign: 'center',
                      lineHeight: 1.4,
                      letterSpacing: '0.01em',
                    }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle tagline */}
            <p style={{
              fontFamily: "'Jost', system-ui, sans-serif",
              fontWeight: 300,
              fontSize: 14,
              color: '#a07060',
              textAlign: 'center',
              marginTop: 48,
              letterSpacing: '0.04em',
            }}>
              From first consultation to your baby's first smile — complete care under one roof.
            </p>
          </div>
        </section>

        {/* ── Why Choose Us ─────────────────────────────── */}
        <section
          id="why-us"
          style={{
            background: 'linear-gradient(168deg, #fdf8f3 0%, #faf3ed 55%, #f6ece4 100%)',
            overflow: 'hidden',
          }}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            minHeight: '85vh',
          }}>

            {/* Text column */}
            <div style={{
              padding: 'clamp(56px, 8vw, 100px) clamp(36px, 6vw, 80px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                <div style={{ width: 30, height: 1, background: '#c49080' }} />
                <span style={{
                  fontFamily: "'Jost', system-ui, sans-serif",
                  fontSize: 10,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: '#b08070',
                }}>Why Choose Us</span>
              </div>

              <h2 style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(32px, 4vw, 50px)',
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: '-0.022em',
                color: '#2e1a14',
                margin: '0 0 20px',
              }}>
                Where Every Mother
                <br />
                <em style={{ fontStyle: 'italic', color: '#b87060' }}>Feels at Home</em>
              </h2>

              <p style={{
                fontFamily: "'Jost', system-ui, sans-serif",
                fontWeight: 300,
                fontSize: 15.5,
                lineHeight: 1.85,
                color: '#6a4838',
                margin: '0 0 36px',
                maxWidth: 460,
              }}>
                At Guru Shree Hospital, we combine cutting-edge medical technology with
                heartfelt human care. Every room, every procedure, every smile is designed
                around one purpose — your comfort and your baby's safety.
              </p>

              {/* Feature list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
                {[
                  { icon: '🏥', title: 'State-of-the-Art Facilities', desc: 'Modern OTs, advanced NICU & private recovery suites.' },
                  { icon: '👩‍⚕️', title: 'Expert All-Women Care Team', desc: 'Specialists who understand a woman\'s journey deeply.' },
                  { icon: '💗', title: 'Personalised Birth Plans', desc: 'Your preferences, your pace — we honour every choice.' },
                  { icon: '🕐', title: '24 / 7 Emergency Support', desc: 'Round-the-clock care whenever you need us most.' },
                ].map(({ icon, title, desc }) => (
                  <div key={title} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'linear-gradient(135deg, #fde8d8 0%, #f5cfc0 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      flexShrink: 0,
                    }}>{icon}</div>
                    <div>
                      <div style={{
                        fontFamily: "'DM Serif Display', Georgia, serif",
                        fontSize: 16,
                        color: '#2e1a14',
                        marginBottom: 3,
                        lineHeight: 1.2,
                      }}>{title}</div>
                      <div style={{
                        fontFamily: "'Jost', system-ui, sans-serif",
                        fontWeight: 300,
                        fontSize: 13.5,
                        color: '#8a6050',
                        lineHeight: 1.6,
                      }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                borderTop: '1px solid rgba(200,160,140,0.2)',
                paddingTop: 32,
              }}>
                {[
                  { n: '98%', l: 'Patient Satisfaction' },
                  { n: '500+', l: 'Deliveries / Year' },
                  { n: '0', l: 'Compromise on Safety' },
                ].map(({ n, l }, i) => (
                  <div key={l} style={{
                    textAlign: 'center',
                    borderRight: i < 2 ? '1px solid rgba(200,160,140,0.2)' : 'none',
                    padding: '0 12px',
                  }}>
                    <div style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontSize: 'clamp(26px, 3vw, 38px)',
                      color: '#c4705a',
                      lineHeight: 1,
                      marginBottom: 6,
                    }}>{n}</div>
                    <div style={{
                      fontFamily: "'Jost', system-ui, sans-serif",
                      fontSize: 10,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#a07060',
                      lineHeight: 1.4,
                    }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo column */}
            <div style={{
              position: 'relative',
              minHeight: 520,
              overflow: 'hidden',
              backgroundColor: '#e8d4c8',
            }}>
              <img
                src={aboutDoctorImg}
                alt="Guru Shree Hospital doctor with patient"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  display: 'block',
                }}
              />
              {/* Overlay gradient */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to left, transparent 55%, rgba(253,248,243,0.88) 100%)',
              }} />
              {/* Floating badge */}
              <div style={{
                position: 'absolute',
                bottom: 36,
                right: 32,
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(12px)',
                borderRadius: 16,
                padding: '18px 24px',
                boxShadow: '0 8px 32px rgba(160,100,80,0.15)',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f0c4b8 0%, #e4a080 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  flexShrink: 0,
                }}>⭐</div>
                <div>
                  <div style={{
                    fontFamily: "'DM Serif Display', Georgia, serif",
                    fontSize: 17,
                    color: '#2e1a14',
                    lineHeight: 1,
                  }}>Trusted by Families</div>
                  <div style={{
                    fontFamily: "'Jost', system-ui, sans-serif",
                    fontSize: 11,
                    color: '#a07060',
                    letterSpacing: '0.08em',
                    marginTop: 4,
                  }}>15,000+ Happy Mothers</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Doctors ────────────────────────────────────── */}
        <section
          id="doctors"
          style={{
            background: 'linear-gradient(168deg, #fdf8f3 0%, #f6ece4 100%)',
            padding: 'clamp(64px, 10vw, 120px) clamp(28px, 7vw, 100px)',
          }}
        >
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 30, height: 1, background: '#c49080' }} />
              <span style={{
                fontFamily: "'Jost', system-ui, sans-serif",
                fontSize: 10,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#b08070',
              }}>
                Our Specialists
              </span>
            </div>

            <h2 style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 'clamp(32px, 3.5vw, 50px)',
              fontWeight: 400,
              color: '#2e1a14',
              margin: '0 0 56px',
              letterSpacing: '-0.02em',
            }}>
              Meet Our Doctors
            </h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: 24,
            }}>
              {[
                { name: 'Dr. Priya Sharma', role: 'Senior Obstetrician', exp: '18 yrs', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=480&fit=crop&auto=format&q=80' },
                { name: 'Dr. Anita Verma', role: 'Gynecologist', exp: '14 yrs', img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=480&fit=crop&auto=format&q=80' },
                { name: 'Dr. Meera Nair', role: 'Neonatologist', exp: '12 yrs', img: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=480&fit=crop&auto=format&q=80' },
                { name: 'Dr. Sunita Rao', role: 'Fertility Specialist', exp: '16 yrs', img: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=480&fit=crop&auto=format&q=80' },
              ].map(({ name, role, exp, img }) => (
                <div
                  key={name}
                  style={{
                    borderRadius: 20,
                    overflow: 'hidden',
                    background: '#fff',
                    border: '1px solid rgba(220,190,178,0.25)',
                    transition: 'transform 0.28s ease, box-shadow 0.28s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'
                    ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 18px 48px rgba(160,100,80,0.14)'
                  }}
                  onMouseLeave={e => {
                    ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
                    ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
                  }}
                >
                  <div style={{ position: 'relative', height: 260, overflow: 'hidden', background: '#e8d4cc' }}>
                    <img
                      src={img}
                      alt={name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(30,14,10,0.45) 0%, transparent 55%)',
                    }} />
                  </div>
                  <div style={{ padding: '22px 24px 26px' }}>
                    <div style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontSize: 19,
                      color: '#2e1a14',
                      marginBottom: 6,
                      lineHeight: 1.2,
                    }}>
                      {name}
                    </div>
                    <div style={{
                      fontFamily: "'Jost', system-ui, sans-serif",
                      fontSize: 12,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#b08070',
                      marginBottom: 14,
                    }}>
                      {role}
                    </div>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      background: 'rgba(240,210,200,0.35)',
                      borderRadius: 50,
                      padding: '5px 14px',
                    }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#c49080' }} />
                      <span style={{
                        fontFamily: "'Jost', system-ui, sans-serif",
                        fontSize: 11,
                        color: '#8a5848',
                        letterSpacing: '0.06em',
                      }}>
                        {exp} experience
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Testimonials ────────────────────────────────── */}
        <section
          id="testimonials"
          style={{
            background: '#faf6f1',
            padding: 'clamp(64px, 10vw, 120px) clamp(28px, 7vw, 100px)',
          }}
        >
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 30, height: 1, background: '#c49080' }} />
              <span style={{
                fontFamily: "'Jost', system-ui, sans-serif",
                fontSize: 10,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#b08070',
              }}>
                Patient Stories
              </span>
            </div>

            <h2 style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 'clamp(32px, 3.5vw, 50px)',
              fontWeight: 400,
              color: '#2e1a14',
              margin: '0 0 56px',
              letterSpacing: '-0.02em',
            }}>
              Words from Our Mothers
            </h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 24,
            }}>
              {[
                { quote: 'The care I received was beyond anything I expected. Every nurse and doctor made me feel safe and loved throughout my entire pregnancy.', name: 'Riya Patel', tag: 'First-time mother' },
                { quote: 'After two difficult pregnancies elsewhere, Guru Shree gave me the confidence and expert care I needed. My baby arrived healthy and happy.', name: 'Deepa Menon', tag: 'High-risk pregnancy' },
                { quote: 'The lactation clinic was a lifesaver. The team was patient, knowledgeable, and genuinely caring. I cannot recommend them enough.', name: 'Kavya Iyer', tag: 'Postnatal care' },
              ].map(({ quote, name, tag }) => (
                <div
                  key={name}
                  style={{
                    padding: '36px 32px',
                    borderRadius: 20,
                    background: '#fff',
                    border: '1px solid rgba(220,190,178,0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                    transition: 'transform 0.28s ease, box-shadow 0.28s ease',
                  }}
                  onMouseEnter={e => {
                    ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)'
                    ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 14px 40px rgba(160,100,80,0.12)'
                  }}
                  onMouseLeave={e => {
                    ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
                    ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
                  }}
                >
                  {/* Quote mark */}
                  <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
                    <path d="M0 24V14.4C0 6.4 4.8 1.6 14.4 0l1.6 2.4C10.4 3.6 7.6 6.4 7.2 10.4H12V24H0zm18 0V14.4C18 6.4 22.8 1.6 32.4 0L34 2.4C28.4 3.6 25.6 6.4 25.2 10.4H30V24H18z" fill="rgba(196,144,128,0.25)" />
                  </svg>
                  <p style={{
                    fontFamily: "'Jost', system-ui, sans-serif",
                    fontWeight: 300,
                    fontSize: 15,
                    lineHeight: 1.8,
                    color: '#6a4838',
                    margin: 0,
                    flex: 1,
                  }}>
                    {quote}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #f0c4b8 0%, #e4a898 100%)',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontSize: 18,
                      color: '#7a3828',
                    }}>
                      {name[0]}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "'DM Serif Display', Georgia, serif",
                        fontSize: 16,
                        color: '#2e1a14',
                        lineHeight: 1.2,
                      }}>
                        {name}
                      </div>
                      <div style={{
                        fontFamily: "'Jost', system-ui, sans-serif",
                        fontSize: 11,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#b08070',
                        marginTop: 3,
                      }}>
                        {tag}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ──────────────────────────────────── */}
        <section
          id="contact"
          style={{
            background: 'linear-gradient(135deg, #2e1810 0%, #4a2820 50%, #3a2018 100%)',
            padding: 'clamp(72px, 10vw, 120px) clamp(28px, 7vw, 100px)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative blush halo */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '60vw',
              height: '60vw',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(200,110,85,0.1) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: 600, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 24, height: 1, background: 'rgba(220,165,145,0.45)' }} />
              <span
                style={{
                  fontFamily: "'Jost', system-ui, sans-serif",
                  fontSize: 10,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'rgba(220,165,145,0.65)',
                }}
              >
                Begin Your Journey
              </span>
              <div style={{ width: 24, height: 1, background: 'rgba(220,165,145,0.45)' }} />
            </div>

            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(34px, 4.5vw, 58px)',
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
                color: 'rgba(255,248,242,0.95)',
                margin: '0 0 40px',
              }}
            >
              Every Baby Deserves the{' '}
              <em style={{ fontStyle: 'italic', color: 'rgba(235,170,148,0.95)' }}>
                Best Beginning
              </em>
            </h2>

            <button
              style={{
                fontFamily: "'Jost', system-ui, sans-serif",
                fontWeight: 500,
                fontSize: 13,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#2e1810',
                background: 'linear-gradient(135deg, #f0c4b2 0%, #e8a890 100%)',
                border: 'none',
                borderRadius: 50,
                padding: '18px 56px',
                cursor: 'pointer',
                boxShadow: '0 12px 40px rgba(230,155,130,0.3)',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-3px)'
                ;(e.currentTarget as HTMLButtonElement).style.boxShadow = '0 18px 52px rgba(230,155,130,0.45)'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'
                ;(e.currentTarget as HTMLButtonElement).style.boxShadow = '0 12px 40px rgba(230,155,130,0.3)'
              }}
            >
              Book Appointment
            </button>

            <p
              style={{
                marginTop: 20,
                fontFamily: "'Jost', system-ui, sans-serif",
                fontSize: 12,
                color: 'rgba(220,175,155,0.5)',
                letterSpacing: '0.08em',
              }}
            >
              Mon – Sat &nbsp;·&nbsp; 8:00 AM – 7:00 PM
            </p>
          </div>
        </section>

        {/* ── Footer ─────────────────────────────────────── */}
        <footer style={{ background: '#fde8d8', borderTop: '1px solid rgba(200,140,110,0.18)' }}>

          {/* Main footer grid */}
          <div style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: 'clamp(56px, 8vw, 96px) clamp(28px, 7vw, 100px) clamp(40px, 6vw, 72px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'clamp(36px, 5vw, 64px)',
          }}>

            {/* Brand column */}
            <div style={{ gridColumn: 'span 1' }}>
              <LogoMark dark />
              <p style={{
                fontFamily: "'Jost', system-ui, sans-serif",
                fontWeight: 300,
                fontSize: 13.5,
                lineHeight: 1.8,
                color: '#000',
                margin: '20px 0 28px',
                maxWidth: 240,
              }}>
                Compassionate maternity and women's health care for over two decades.
              </p>
              {/* Social icons */}
              <div style={{ display: 'flex', gap: 12 }}>
                {[
                  { label: 'Facebook', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                  { label: 'Instagram', path: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z' },
                  { label: 'YouTube', path: 'M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z' },
                ].map(({ label, path }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      border: '1px solid rgba(160,100,80,0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'border-color 0.25s, background 0.25s',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLAnchorElement
                      el.style.borderColor = 'rgba(160,100,80,0.7)'
                      el.style.background = 'rgba(0,0,0,0.05)'
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLAnchorElement
                      el.style.borderColor = 'rgba(160,100,80,0.35)'
                      el.style.background = 'transparent'
                    }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(140,80,60,0.75)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 17,
                fontWeight: 400,
                color: '#000',
                margin: '0 0 20px',
              }}>Quick Links</h4>
              <div style={{ height: 1, background: 'linear-gradient(to right, rgba(160,100,80,0.3), transparent)', marginBottom: 20 }} />
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                {['Home', 'About Us', 'Our Services', 'Meet Doctors', 'Testimonials', 'Contact'].map(link => (
                  <li key={link}>
                    <a href="#" style={{
                      fontFamily: "'Jost', system-ui, sans-serif",
                      fontWeight: 300,
                      fontSize: 13.5,
                      color: '#000',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '7px 0',
                      borderBottom: '1px solid rgba(180,120,100,0.1)',
                      transition: 'color 0.22s, gap 0.22s',
                    }}
                    onMouseEnter={e => {
                      const a = e.currentTarget as HTMLAnchorElement
                      a.style.color = '#000'
                      a.style.gap = '14px'
                    }}
                    onMouseLeave={e => {
                      const a = e.currentTarget as HTMLAnchorElement
                      a.style.color = '#000'
                      a.style.gap = '8px'
                    }}
                    >
                      <span style={{ width: 10, height: 1, background: 'rgba(160,100,80,0.5)', flexShrink: 0 }} />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 17,
                fontWeight: 400,
                color: '#000',
                margin: '0 0 20px',
              }}>Services</h4>
              <div style={{ height: 1, background: 'linear-gradient(to right, rgba(160,100,80,0.3), transparent)', marginBottom: 20 }} />
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                {['Antenatal Care', 'Labour & Delivery', 'Neonatal ICU', 'Postnatal Support', 'High-Risk Pregnancy', 'Lactation Clinic'].map(s => (
                  <li key={s}>
                    <a href="#" style={{
                      fontFamily: "'Jost', system-ui, sans-serif",
                      fontWeight: 300,
                      fontSize: 13.5,
                      color: '#000',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '7px 0',
                      borderBottom: '1px solid rgba(180,120,100,0.1)',
                      transition: 'color 0.22s, gap 0.22s',
                    }}
                    onMouseEnter={e => {
                      const a = e.currentTarget as HTMLAnchorElement
                      a.style.color = '#000'
                      a.style.gap = '14px'
                    }}
                    onMouseLeave={e => {
                      const a = e.currentTarget as HTMLAnchorElement
                      a.style.color = '#000'
                      a.style.gap = '8px'
                    }}
                    >
                      <span style={{ width: 10, height: 1, background: 'rgba(160,100,80,0.5)', flexShrink: 0 }} />
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 17,
                fontWeight: 400,
                color: '#000',
                margin: '0 0 20px',
              }}>Contact Us</h4>
              <div style={{ height: 1, background: 'linear-gradient(to right, rgba(160,100,80,0.3), transparent)', marginBottom: 20 }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0', text: '12, Hospital Road, Sector 5, City – 400001' },
                  { icon: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z', text: '+91 98765 43210' },
                  { icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6', text: 'info@gurushreedevi.com' },
                  { icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', text: 'Emergency: 108  ·  Mon–Sat 8am–7pm' },
                ].map(({ icon, text }) => (
                  <div key={text} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: 'rgba(200,140,120,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 1,
                    }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(150,80,60,0.8)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d={icon} />
                      </svg>
                    </div>
                    <span style={{
                      fontFamily: "'Jost', system-ui, sans-serif",
                      fontWeight: 300,
                      fontSize: 13,
                      lineHeight: 1.65,
                      color: '#000',
                    }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{
            borderTop: '1px solid rgba(180,120,100,0.18)',
            padding: 'clamp(18px, 3vw, 28px) clamp(28px, 7vw, 100px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}>
            <span style={{
              fontFamily: "'Jost', system-ui, sans-serif",
              fontSize: 11,
              color: '#000',
              letterSpacing: '0.05em',
            }}>
              © 2026 Guru Shree Hospital. All rights reserved.
            </span>
            <div style={{ display: 'flex', gap: 24 }}>
              {['Privacy Policy', 'Terms of Use', 'Sitemap'].map(item => (
                <a key={item} href="#" style={{
                  fontFamily: "'Jost', system-ui, sans-serif",
                  fontSize: 11,
                  color: '#000',
                  textDecoration: 'none',
                  letterSpacing: '0.05em',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#000' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#000' }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>

      {/* Scroll dot animation */}
      <style>{`
        @keyframes scrollDot {
          0%   { opacity: 1; transform: translateY(0); }
          80%  { opacity: 0; transform: translateY(10px); }
          100% { opacity: 0; transform: translateY(10px); }
        }
      `}</style>
    </div>
  )
}
