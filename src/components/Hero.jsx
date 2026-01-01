import './Hero.css'
import portadaImage from '../assets/imagenes/portada.jpg'
import { useEffect, useState } from 'react'

function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById('contacto')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section id="inicio" className="hero-palacios-section" style={{ backgroundImage: `url(${portadaImage})` }} aria-label="Palacios Apart - Hospedaje temporario en Sunchales, Santa Fe">
      <div className="hero-palacios-overlay"></div>
      <div className="hero-palacios-gradient-orbs">
        <div className="hero-palacios-orb hero-palacios-orb-1"></div>
        <div className="hero-palacios-orb hero-palacios-orb-2"></div>
        <div className="hero-palacios-orb hero-palacios-orb-3"></div>
      </div>
      <div className="hero-palacios-particles">
        {[...Array(12)].map((_, i) => {
          const x = Math.random() * 100;
          const y = Math.random() * 100;
          const dx = (Math.random() - 0.5) * 60;
          const dy = (Math.random() - 0.5) * 80;
          return (
            <div 
              key={i} 
              className="hero-palacios-particle" 
              style={{ 
                '--delay': `${i * 0.4}s`,
                '--x': x,
                '--y': y,
                '--dx': dx,
                '--dy': dy
              }}
            ></div>
          );
        })}
      </div>
      <div className={`hero-palacios-content ${isVisible ? 'hero-palacios-visible' : ''}`}>
        <div className="hero-palacios-title-container">
          <h1 className="hero-palacios-title">
            <span className="hero-palacios-title-line hero-palacios-title-first">
              <span className="hero-palacios-title-text">Palacios</span>
            </span>
            <span className="hero-palacios-title-line hero-palacios-highlight hero-palacios-title-second">
              <span className="hero-palacios-title-text">Apart</span>
            </span>
          </h1>
        </div>
        <p className="hero-palacios-subtitle">
          TU HOGAR LEJOS DE CASA PARA APOSTAR A UNA EXPERIENCIA UNICA DE VIDA EN ESTA MARAVILLOSA CIUDAD.
        </p>
        <div className="hero-palacios-buttons">
          <button className="hero-palacios-button hero-palacios-primary" onClick={scrollToContact}>
            <span>Disponibilidad</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="hero-palacios-button hero-palacios-secondary" onClick={() => {
            const element = document.getElementById('galeria')
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' })
            }
          }}>
            <span>Ver Galería</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 6H16M4 10H16M4 14H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
      <div className="hero-palacios-scroll-indicator" onClick={scrollDown}>
        <div className="hero-palacios-scroll-arrow">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </section>
  )
}

export default Hero

