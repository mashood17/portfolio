import { motion, AnimatePresence } from 'framer-motion'
import photo from '../assets/mshd2.jpg'
import { useResponsive } from '../hooks/useResponsive'
import { useTheme } from '../hooks/useTheme'
import { useState, useEffect } from 'react'


const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { isMobile } = useResponsive()
  const { isDark, toggleTheme } = useTheme()
  

  return (
        <div className="fixed top-5 left-0 right-0 z-50 flex justify-center px-3">      
        <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{
          boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
        }}        
        style={{
          background: isDark 
            ? 'var(--glass-bg-dark)' 
            : 'var(--glass-bg-light)',
          border: isDark
            ? '1px solid var(--glass-border-dark)'
            : '1px solid var(--glass-border-light)',

          backdropFilter: isMobile ? 'blur(12px)' : 'blur(18px)',
          WebkitBackdropFilter: isMobile ? 'blur(12px)' : 'blur(18px)',

          borderRadius: '9999px',
          display: 'flex',
          alignItems: 'center',
          gap: isMobile ? '6px' : '2px',
          padding: isMobile ? '10px 10px' : '6px 8px',
          maxWidth: isMobile ? '95%' : '700px',

          boxShadow: isDark
            ? '0 6px 20px rgba(0,0,0,0.25)'
            : '0 6px 20px rgba(0,0,0,0.08)',

          width: 'fit-content',

          transition: 'all 0.3s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {/* ── LEFT: Avatar + Status ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            paddingLeft: '6px',
            paddingRight: '14px',
            borderRight: '1px solid rgba(255,255,255,0.08)',
            marginRight: '6px',
            flexShrink: 0,
          }}
          >
          {/* Avatar */}
          <div
            style={{
              width: isMobile ? '38px' : '50px',
              height: isMobile ? '38px' : '50px',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '.5px solid rgba(255,255,255,0.15)',
              flexShrink: 0,
              background: 'linear-gradient(135deg, #B6FF3B22, #B6FF3B55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              color: 'var(--accent)',
              fontWeight: 700,
            }}
          >
           <motion.img
                src={photo}
                alt="avatar"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                />

          </div>

          {/* Status pill — refined into its own bordered capsule instead
              of loose dot+text sitting in the divider gap */}
          {!isMobile && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '5px 12px 5px 9px',
                borderRadius: '9999px',
                background: isDark
                  ? 'rgba(74,222,128,0.07)'
                  : 'rgba(34,197,94,0.06)',
                border: isDark
                  ? '1px solid rgba(74,222,128,0.16)'
                  : '1px solid rgba(34,197,94,0.14)',
              }}
            >
              {/* Pulsing green dot */}
              <div style={{ position: 'relative', width: '6px', height: '6px', flexShrink: 0 }}>
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '50%',
                    background: '#4ade80',
                    animation: 'ping 1.8s cubic-bezier(0,0,0.2,1) infinite',
                    opacity: 0.55,
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '50%',
                    background: '#22c55e',
                    boxShadow: '0 0 6px rgba(34,197,94,0.6)',
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: '10.5px',
                  color: isDark ? 'rgba(255,255,255,0.82)' : 'rgba(0,0,0,0.72)',
                  whiteSpace: 'nowrap',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                }}
              >
                Available for work
              </span>
            </div>
          )}
        </div>

        {/* ── CENTER: Nav Links ── */}
        <div style={{
          display: isMobile ? 'none' : 'flex',
            alignItems: 'center',
            gap: isMobile ? '0px' : '2px',
            overflowX: isMobile ? 'auto' : 'visible',
            maxWidth: isMobile ? '160px' : 'none',
            }}>
          {navLinks.map(({ label, href }) => (
            <NavLink key={label} href={href} label={label} isMobile={isMobile} isDark={isDark} />          ))}
        </div>

{isMobile && (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            paddingRight: '6px',
          }}>
            {/* Modern sliding switch — glassy track with a knob that
                travels + crossfades icon, instead of a static emoji circle */}
            <motion.button
              onClick={toggleTheme}
              whileTap={{ scale: 0.96 }}
              aria-label="Toggle theme"
              style={{
                position: 'relative',
                width: '56px',
                height: '30px',
                borderRadius: '9999px',
                padding: '3px',
                display: 'flex',
                alignItems: 'center',
                background: isDark
                  ? 'linear-gradient(135deg, rgba(255,255,255,0.09), rgba(255,255,255,0.04))'
                  : 'linear-gradient(135deg, rgba(0,0,0,0.07), rgba(0,0,0,0.03))',
                border: isDark
                  ? '1px solid rgba(255,255,255,0.14)'
                  : '1px solid rgba(0,0,0,0.1)',
                boxShadow: isDark
                  ? 'inset 0 1px 3px rgba(0,0,0,0.35)'
                  : 'inset 0 1px 2px rgba(0,0,0,0.06)',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <motion.div
                animate={{ x: isDark ? 26 : 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  background: isDark
                    ? 'linear-gradient(160deg, #2a2a2a, #141414)'
                    : 'linear-gradient(160deg, #ffffff, #f0f0f0)',
                  boxShadow: isDark
                    ? '0 2px 6px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)'
                    : '0 2px 6px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)',
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isDark ? 'moon' : 'sun'}
                    initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'flex' }}
                  >
                    {isDark ? '🌙' : '☀️'}
                  </motion.span>
                </AnimatePresence>
              </motion.div>
            </motion.button>
          </div>
        )}

        {/* Resume Button (Secondary Premium CTA) */}
        <motion.a
          href="/Mahammad_Mashood_FullStackDeveloper.pdf"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2 }}
          style={{
            minWidth: isMobile ? '90px' : 'auto',
            flexShrink: 0,
            minHeight: isMobile ? '42px' : '36px',
            padding: isMobile ? '8px 14px' : '7px 16px',
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.04)',
            color: '#C9A84C',
            border: '1px solid rgba(255,255,255,0.12)',
            fontWeight: 600,
            fontSize: isMobile ? '12px' : '12.5px',
            whiteSpace: 'nowrap',
            borderRadius: '9999px',
            textDecoration: 'none',
            letterSpacing: '0.01em',
            lineHeight: 1,
            transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.border = '1px solid rgba(182,255,59,0.4)'
            e.currentTarget.style.boxShadow = '0 0 12px rgba(182,255,59,0.15)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.border = '1px solid rgba(255,255,255,0.12)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Resume ↓
        </motion.a>

        {/* Contact Button (Primary CTA) — desktop only. On mobile this
            same CTA already lives in the fullscreen menu, so showing it
            here too duplicated it. */}
          {!isMobile && (
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            style={{
              minHeight: '36px',
              padding: '7px 16px',
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255,255,255,0.04)',
              color: '#C9A84C',
              border: '1px solid rgba(255,255,255,0.12)',
              fontWeight: 600,
              fontSize: '12.5px',
              borderRadius: '9999px',
              textDecoration: 'none',
              letterSpacing: '0.01em',
              lineHeight: 1,
              transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            Contact
          </motion.a>
          )}
          {isMobile && (
            <motion.button
              onClick={() => setMenuOpen(true)}
              whileTap={{ scale: 0.95 }}
              aria-label="Open menu"
              style={{
                minHeight: '42px',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: '9999px',
                fontSize: '11.5px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: isDark ? 'white' : 'black',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              Menu
            </motion.button>
          )}
        </motion.nav>
      {!isMobile && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            right: '24px',
            transform: 'translateY(-50%)',
            zIndex: 1001,
          }}
        >
          <motion.button
            onClick={toggleTheme}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Toggle theme"
            style={{
              position: 'relative',
              width: '52px',
              height: '28px',
              borderRadius: '9999px',
              padding: '3px',
              display: 'flex',
              alignItems: 'center',
              background: isDark
                ? 'linear-gradient(135deg, rgba(255,255,255,0.09), rgba(255,255,255,0.04))'
                : 'linear-gradient(135deg, rgba(0,0,0,0.07), rgba(0,0,0,0.03))',
              border: isDark
                ? '1px solid rgba(255,255,255,0.14)'
                : '1px solid rgba(0,0,0,0.1)',
              boxShadow: isDark
                ? 'inset 0 1px 3px rgba(0,0,0,0.35), 0 6px 20px rgba(0,0,0,0.12)'
                : 'inset 0 1px 2px rgba(0,0,0,0.06), 0 6px 20px rgba(0,0,0,0.08)',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <motion.div
              animate={{ x: isDark ? 24 : 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                background: isDark
                  ? 'linear-gradient(160deg, #2a2a2a, #141414)'
                  : 'linear-gradient(160deg, #ffffff, #f0f0f0)',
                boxShadow: isDark
                  ? '0 2px 6px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)'
                  : '0 2px 6px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'moon' : 'sun'}
                  initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: 'flex' }}
                >
                  {isDark ? '🌙' : '☀️'}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </motion.button>
        </div>
      )}
          {isMobile && menuOpen && (
  <>
    {/* BACKDROP */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setMenuOpen(false)}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.65)',
        backdropFilter: 'blur(10px)',
        zIndex: 998,
      }}
    />

    {/* FULLSCREEN MENU */}
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,

        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',

        gap: '28px',
      }}
    >

      {/* CLOSE */}
      <button
        onClick={() => setMenuOpen(false)}
        style={{
          position: 'absolute',
          top: '24px',
          right: '24px',
          width: '42px',
          height: '42px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.12)',
          background: 'rgba(255,255,255,0.06)',
          color: isDark ? 'white' : 'black',
          fontSize: '18px',
        }}
      >
        ✕
      </button>

      {/* LINKS */}
      {navLinks.map(({ label, href }, i) => (
        <motion.a
          key={label}
          href={href}
          onClick={() => setMenuOpen(false)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * i }}
          style={{
            fontSize: '28px',
            fontWeight: 600,
            color: 'white',
            textDecoration: 'none',
            letterSpacing: '-0.02em',

            transition: 'all 0.25s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'var(--accent)'
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'white'
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          {label}
        </motion.a>
      ))}

      {/* EXTRA CTA (VERY PREMIUM) */}
      <motion.a
        href="#contact"
        onClick={() => setMenuOpen(false)}
        whileTap={{ scale: 0.95 }}
        style={{
          marginTop: '20px',
          padding: '10px 18px',
          borderRadius: '999px',
          background: 'linear-gradient(135deg, var(--accent), var(--accent-secondary))',
          color: '#C9A84C',
          fontWeight: 700,
          border: 'none',
          boxShadow: '0 6px 20px rgba(182,255,59,0.35)',
          textDecoration: 'none',
          fontSize: '13px',
          letterSpacing: '0.08em',
        }}
      >
        CONTACT
      </motion.a>

    </motion.div>
  </>
)}                   
          {/* Ping keyframe injected inline */}
          <style>{`
            @keyframes ping {
              75%, 100% { transform: scale(2); opacity: 0; }
            }
          `}</style>
      </div>
  )
}

function NavLink({ href, label, isMobile, isDark }) {
  return (
    <motion.a
      href={href}
      whileHover={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
      whileTap={{ scale: 0.97 }}
      style={{
        fontSize: isMobile ? '12.5px' : '13px',
        padding: isMobile ? '8px 12px' : '7px 13px',
        minHeight: isMobile ? '40px' : '34px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: isDark 
          ? 'var(--glass-text-dark)' 
          : 'var(--glass-text-light)',
        fontWeight: 450,
        borderRadius: '9999px',
        textDecoration: 'none',
        borderBottom: 'none',      // ✅ kills underline
        outline: 'none',
        boxShadow: 'none',
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </motion.a>
  )
}