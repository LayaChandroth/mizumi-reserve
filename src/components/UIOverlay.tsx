import { useState } from 'react'
import { useSceneStore, CHAPTERS } from '../store/sceneStore'
import { MagneticButton } from './MagneticButton'

export default function UIOverlay() {
  const { currentChapter, isMobile, scrollProgress } = useSceneStore()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const chapter = CHAPTERS[currentChapter]
  const showContact = scrollProgress > 0.85

  const getContactStyle = (): React.CSSProperties => {
    const baseStyle = isMobile 
      ? { ...styles.contactSection, ...styles.contactSectionMobile }
      : styles.contactSection

    if (!showContact) {
      return {
        ...baseStyle,
        opacity: 0,
        transform: isMobile ? 'translateY(30px)' : 'translateY(30px) translateX(20px)',
        pointerEvents: 'none' as const,
      }
    }

    return {
      ...baseStyle,
      opacity: 1,
      transform: 'translateY(0) translateX(0)',
      pointerEvents: 'auto' as const,
    }
  }
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    configuration: '',
    consent: false,
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('sending')
    setTimeout(() => {
      setFormStatus('success')
      setFormData({ name: '', email: '', phone: '', configuration: '', consent: false })
      setTimeout(() => setFormStatus('idle'), 3000)
    }, 1500)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  return (
    <div style={styles.container}>
      <nav style={isMobile ? { ...styles.nav, ...styles.navMobile } : styles.nav} className="glass">
        <div style={styles.logo}>MZ</div>
        
        {isMobile ? (
          <button 
            style={styles.menuButton}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        ) : (
          <div style={styles.navLinks}>
            {['Explore', 'Amenities', 'Gallery', 'Contact'].map((link) => (
              <span key={link} style={styles.navLink}>{link}</span>
            ))}
          </div>
        )}
      </nav>

      {isMobile && isMenuOpen && (
        <div style={styles.mobileMenu} className="glass">
          {['Explore', 'Amenities', 'Gallery', 'Contact'].map((link) => (
            <div key={link} style={styles.mobileMenuItem}>{link}</div>
          ))}
        </div>
      )}

      <div style={styles.scrollIndicator}>
        <div style={styles.scrollLine} />
        <span style={styles.scrollText}>Scroll</span>
      </div>

      <div style={styles.progressBar}>
        <div style={{ ...styles.progressFill, width: `${(currentChapter + 1) / CHAPTERS.length * 100}%` }} />
      </div>

      <div style={isMobile ? { ...styles.chapterInfo, ...styles.chapterInfoMobile } : styles.chapterInfo}>
        <div style={styles.chapterBadge}>0{currentChapter + 1} / 0{CHAPTERS.length}</div>
        <h1 style={isMobile ? { ...styles.chapterTitle, fontSize: 36 } : styles.chapterTitle}>{chapter?.title}</h1>
        <p style={styles.chapterSubtitle}>{chapter?.subtitle}</p>
      </div>

      {!isMobile && !showContact && (
        <div style={styles.features}>
          {[
            { text: 'Large Living Balconies' },
            { text: '~75% Carpet Area Efficiency' },
            { text: '~77% Open Space' },
            { text: '30+ World-class Amenities' },
          ].map((feature, i) => (
            <div key={i} style={styles.featureItem}>
              <span style={styles.featureArrow}>→</span>
              {feature.text}
            </div>
          ))}
        </div>
      )}

      {showContact && (
        <div style={getContactStyle()} className="glass">
          <h2 style={styles.contactTitle}>Experience Mizumi Reserve</h2>
          <p style={styles.contactSubtitle}>Schedule your private viewing today</p>

          <form style={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleInputChange}
              style={styles.input}
              className="glass"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              style={styles.input}
              className="glass"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              style={styles.input}
              className="glass"
              required
            />
            <select
              name="configuration"
              value={formData.configuration}
              onChange={handleInputChange}
              style={styles.select}
              className="glass"
              required
            >
              <option value="">Select Configuration</option>
              <option value="3bhk-t1">3 BHK - 1900 SQ.FT - ₹ 2.47 Cr*</option>
              <option value="3bhk-t2">3 BHK - 2164 SQ.FT - ₹ 2.76 Cr*</option>
              <option value="4bhk">4 BHK - 2476 SQ.FT - ₹ 3.16 Cr*</option>
            </select>
            <label style={styles.checkbox}>
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleInputChange}
              />
              <span style={styles.checkboxText}>
                I agree to be contacted via SMS, Email, WhatsApp
              </span>
            </label>
            <MagneticButton
              type="submit"
              disabled={formStatus === 'sending'}
              style={styles.button}
            >
              {formStatus === 'sending' ? (
                <span style={styles.spinner}>⟳</span>
              ) : formStatus === 'success' ? (
                '✓ Request Sent!'
              ) : (
                'Request Callback'
              )}
            </MagneticButton>
          </form>
        </div>
      )}

      <footer style={styles.footer}>
        <p style={styles.footerText}>© 2026 Assetz Property. RERA: PRM/KA/RERA/1251/310/PR/040226/008450</p>
      </footer>
    </div>
  )
}

  const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 10,
  },
  nav: {
    position: 'fixed',
    top: 20,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    alignItems: 'center',
    gap: 40,
    padding: '14px 36px',
    pointerEvents: 'auto',
    background: 'rgba(15, 20, 25, 0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: 50,
  },
  navMobile: {
    width: 'calc(100% - 32px)',
    justifyContent: 'space-between',
    padding: '12px 20px',
    borderRadius: 16,
  },
  logo: {
    fontSize: 22,
    fontWeight: 500,
    color: '#ffffff',
    letterSpacing: 2,
  },
  navLinks: {
    display: 'flex',
    gap: 28,
  },
  navLink: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    cursor: 'pointer',
    transition: 'color 0.2s, transform 0.2s',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  menuButton: {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.2)',
    color: '#ffffff',
    padding: '8px 12px',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 16,
  },
  mobileMenu: {
    position: 'fixed',
    top: 80,
    left: 16,
    right: 16,
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    pointerEvents: 'auto',
    background: 'rgba(15, 20, 25, 0.95)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
  },
  mobileMenuItem: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    padding: '12px 0',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    cursor: 'pointer',
  },
  scrollIndicator: {
    position: 'fixed',
    bottom: 40,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  scrollLine: {
    width: 1,
    height: 60,
    background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.4))',
  },
  scrollText: {
    fontSize: 10,
    letterSpacing: 4,
    color: 'rgba(255,255,255,0.5)',
    textTransform: 'uppercase',
  },
  progressBar: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    background: 'rgba(255,255,255,0.05)',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #ffffff, rgba(255,255,255,0.7))',
    transition: 'width 0.3s ease',
  },
  chapterInfo: {
    position: 'fixed',
    bottom: 140,
    left: 60,
    maxWidth: 420,
  },
  chapterInfoMobile: {
    bottom: 320,
    left: 20,
    right: 20,
    maxWidth: 'none',
  },
  chapterBadge: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: 3,
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  chapterTitle: {
    fontSize: 56,
    fontWeight: 200,
    letterSpacing: -2,
    marginBottom: 12,
    lineHeight: 1.1,
    color: '#ffffff',
  },
  chapterSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.65)',
    fontWeight: 300,
  },
  features: {
    position: 'fixed',
    right: 60,
    top: '50%',
    transform: 'translateY(-50%)',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: 300,
  },
  featureArrow: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 18,
  },
  contactSection: {
    position: 'fixed',
    right: 60,
    bottom: 140,
    padding: 36,
    width: 380,
    pointerEvents: 'auto',
    background: 'rgba(15, 20, 25, 0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  contactSectionMobile: {
    right: 16,
    left: 16,
    bottom: 100,
    width: 'auto',
    padding: 24,
  },
  contactTitle: {
    fontSize: 22,
    fontWeight: 300,
    marginBottom: 6,
    color: '#ffffff',
  },
  contactSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 24,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  input: {
    padding: '14px 18px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 10,
    color: 'white',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s, background 0.2s',
  },
  select: {
    padding: '14px 18px',
    background: 'rgba(255,255,255, 0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 10,
    color: 'white',
    fontSize: 14,
    outline: 'none',
  },
  checkbox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    cursor: 'pointer',
    marginTop: 4,
  },
  checkboxText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    lineHeight: 1.5,
  },
  button: {
    padding: '16px 28px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    borderRadius: 10,
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    marginTop: 8,
    transition: 'transform 0.2s, box-shadow 0.2s, background 0.3s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  spinner: {
    animation: 'spin 1s linear infinite',
    fontSize: 18,
  },
  footer: {
    position: 'fixed',
    bottom: 20,
    left: '50%',
    transform: 'translateX(-50%)',
    textAlign: 'center',
  },
  footerText: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.35)',
    letterSpacing: 0.5,
  },
}
