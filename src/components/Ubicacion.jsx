import './Ubicacion.css'

function Ubicacion() {
  return (
    <section id="ubicacion" className="ubicacion">
      <div className="container">
        <h2 className="section-title">Ubicación</h2>
        <div className="ubicacion-content">
          <div className="ubicacion-info">
            <div className="direccion-card">
              <h3>📍 Dirección</h3>
              <p>Calle Alfredo Palacios 880</p>
              <p>Casi esquina Crespo</p>
              <p>2322 - Sunchales, Santa Fe</p>
            </div>
            <div className="puntos-interes">
              <h3>Puntos de Interés Cercanos</h3>
              <div className="punto-item">
                <span className="punto-icon">🏥</span>
                <div>
                  <strong>Centro Oncológico Sunchales</strong>
                  <p>A 200 metros</p>
                </div>
              </div>
              <div className="punto-item">
                <span className="punto-icon">🏙️</span>
                <div>
                  <strong>Ciudad de Rafaela</strong>
                  <p>A 35 km</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mapa-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d13686.13523363807!2d-61.56024689957354!3d-30.955582322267762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDU3JzEwLjEiUyA2McKwMzMnMTUuOSJX!5e0!3m2!1ses!2sar!4v1763247844946!5m2!1ses!2sar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Palacios Apart"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Ubicacion

