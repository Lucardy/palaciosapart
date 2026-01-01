import './Servicios.css'

function Servicios() {
  const servicios = [
    { icon: '📶', name: 'WiFi Gratuito', category: 'tecnologia' },
    { icon: '📺', name: 'Smart TV y TV por Cable', category: 'tecnologia' },
    { icon: '❄️', name: 'Aire Acondicionado', category: 'climatizacion' },
    { icon: '🌀', name: 'Ventiladores', category: 'climatizacion' },
    { icon: '🍳', name: 'Cocina Completa', category: 'cocina' },
    { icon: '🔌', name: 'Microondas', category: 'cocina' },
    { icon: '☕', name: 'Pava Eléctrica', category: 'cocina' },
    { icon: '🧊', name: 'Heladera con Freezer', category: 'cocina' },
    { icon: '🚿', name: 'Baños Privados', category: 'comodidades' },
    { icon: '💧', name: 'Agua Potable', category: 'comodidades' },
    { icon: '🔥', name: 'Termotanque', category: 'comodidades' },
    { icon: '👕', name: 'Placares', category: 'comodidades' },
    { icon: '🍽️', name: 'Vajilla y Utensilios', category: 'cocina' },
    { icon: '🛏️', name: 'Ropa de Cama y Ropa Blanca', category: 'comodidades' },
    { icon: '🚗', name: 'Cochera Individual', category: 'exterior' },
    { icon: '🔥', name: 'Patio con Asador', category: 'exterior' },
  ]

  return (
    <section id="servicios" className="servicios">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Servicios y Amenidades</h2>
          <p className="section-intro">
            Todo lo que necesitas para una estadía perfecta
          </p>
        </div>

        <div className="servicios-intro">
          <p className="servicios-description">
            Nuestros departamentos cuentan con todas las comodidades para hacer de tu estadía una experiencia confortable y memorable.
          </p>
        </div>

        <div className="servicios-grid">
          {servicios.map((servicio, index) => (
            <div key={index} className="servicio-card" data-category={servicio.category}>
              <div className="servicio-icon-wrapper">
                <div className="servicio-icon">{servicio.icon}</div>
                <div className="icon-glow"></div>
              </div>
              <h3 className="servicio-name">{servicio.name}</h3>
            </div>
          ))}
        </div>

        <div className="capacidad-card">
          <div className="capacidad-icon">👥</div>
          <div className="capacidad-content">
            <h3>Capacidad</h3>
            <p>Hasta <strong>5 personas</strong> por departamento</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Servicios
