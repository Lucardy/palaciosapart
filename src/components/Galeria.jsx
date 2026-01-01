import { useState } from 'react'
import './Galeria.css'

// Importar todas las imágenes
import img1 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.06 (1).jpeg'
import img2 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.06 (2).jpeg'
import img3 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.06 (3).jpeg'
import img4 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.06.jpeg'
import img5 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.07 (1).jpeg'
import img6 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.07 (2).jpeg'
import img7 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.07 (3).jpeg'
import img8 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.07.jpeg'
import img9 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.08 (1).jpeg'
import img10 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.08 (2).jpeg'
import img11 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.08 (3).jpeg'
import img12 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.08 (4).jpeg'
import img13 from '../assets/imagenes/WhatsApp Image 2025-11-14 at 13.38.08.jpeg'

// Importar videos
import video1 from '../assets/videos/WhatsApp Video 2025-11-14 at 13.31.18.mp4'
import video2 from '../assets/videos/WhatsApp Video 2025-11-14 at 13.33.59.mp4'
import video3 from '../assets/videos/WhatsApp Video 2025-11-14 at 13.36.54.mp4'

// Crear array de medios (imágenes y videos)
const medios = [
  { type: 'image', src: img1 },
  { type: 'image', src: img2 },
  { type: 'image', src: img3 },
  { type: 'video', src: video1 },
  { type: 'image', src: img4 },
  { type: 'image', src: img5 },
  { type: 'video', src: video2 },
  { type: 'image', src: img6 },
  { type: 'image', src: img7 },
  { type: 'image', src: img8 },
  { type: 'video', src: video3 },
  { type: 'image', src: img9 },
  { type: 'image', src: img10 },
  { type: 'image', src: img11 },
  { type: 'image', src: img12 },
  { type: 'image', src: img13 }
]

function Galeria() {
  const [medioSeleccionado, setMedioSeleccionado] = useState(null)
  const [indiceActual, setIndiceActual] = useState(0)

  const abrirModal = (index) => {
    setMedioSeleccionado(medios[index])
    setIndiceActual(index)
  }

  const cerrarModal = () => {
    setMedioSeleccionado(null)
  }

  const medioAnterior = () => {
    const nuevoIndice = indiceActual === 0 ? medios.length - 1 : indiceActual - 1
    setIndiceActual(nuevoIndice)
    setMedioSeleccionado(medios[nuevoIndice])
  }

  const medioSiguiente = () => {
    const nuevoIndice = indiceActual === medios.length - 1 ? 0 : indiceActual + 1
    setIndiceActual(nuevoIndice)
    setMedioSeleccionado(medios[nuevoIndice])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') cerrarModal()
    if (e.key === 'ArrowLeft') medioAnterior()
    if (e.key === 'ArrowRight') medioSiguiente()
  }

  return (
    <section id="galeria" className="galeria">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Galería</h2>
          <p className="section-intro">
            Conoce nuestros departamentos
          </p>
        </div>

        <div className="galeria-grid">
          {medios.map((medio, index) => (
            <div
              key={index}
              className={`galeria-item ${medio.type === 'video' ? 'galeria-video' : ''}`}
              onClick={() => abrirModal(index)}
            >
              <div className="galeria-overlay">
                <span className="galeria-icon">
                  {medio.type === 'video' ? '▶️' : '🔍'}
                </span>
              </div>
              {medio.type === 'video' ? (
                <video
                  src={medio.src}
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.target.play()}
                  onMouseLeave={(e) => {
                    e.target.pause()
                    e.target.currentTime = 0
                  }}
                />
              ) : (
                <img
                  src={medio.src}
                  alt={`Departamento amoblado Palacios Apart en Sunchales, Santa Fe - Imagen ${index + 1} - Hospedaje temporario`}
                  loading="lazy"
                />
              )}
              {medio.type === 'video' && (
                <div className="video-badge">
                  <span>VIDEO</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {medioSeleccionado && (
          <div
            className="modal"
            onClick={cerrarModal}
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            <button className="modal-close" onClick={cerrarModal}>
              ✕
            </button>
            <button
              className="modal-nav modal-prev"
              onClick={(e) => {
                e.stopPropagation()
                medioAnterior()
              }}
            >
              ‹
            </button>
            <button
              className="modal-nav modal-next"
              onClick={(e) => {
                e.stopPropagation()
                medioSiguiente()
              }}
            >
              ›
            </button>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              {medioSeleccionado.type === 'video' ? (
                <video
                  src={medioSeleccionado.src}
                  controls
                  autoPlay
                  className="modal-video"
                />
              ) : (
                <img
                  src={medioSeleccionado.src}
                  alt={`Departamento amoblado Palacios Apart en Sunchales, Santa Fe - Imagen ${indiceActual + 1} - Hospedaje temporario`}
                />
              )}
              <div className="modal-info">
                <span>
                  {indiceActual + 1} / {medios.length}
                  {medioSeleccionado.type === 'video' && ' • Video'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Galeria


