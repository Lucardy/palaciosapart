import './Informacion.css'

function Informacion() {
  return (
    <section id="informacion" className="informacion">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Sobre Nosotros</h2>
          <p className="section-intro">
            Tu hogar lejos de casa en Sunchales, Santa Fe
          </p>
        </div>

        <div className="info-destacada">
          <div className="info-icon">🏠</div>
          <h3>Departamentos amoblados con cochera</h3>
          <div className="info-badges">
            <span className="badge">📅 Alquiler por día o semanas</span>
            <span className="badge">👥 Hasta 5 personas</span>
            <span className="badge">🏥 A 200 mts del Centro Oncológico</span>
          </div>
        </div>

        <div className="informacion-grid">
          <div className="info-card principal">
            <div className="card-icon">📍</div>
            <h3>Ubicación Estratégica</h3>
            <p>
              Palacios Apart está ubicado al sur de la ciudad de Sunchales, provincia de Santa Fe, 
              a 200 mts del Centro Oncológico Sunchales y a 35 km de la ciudad de Rafaela.
            </p>
          </div>

          <div className="info-card">
            <div className="card-icon">🌳</div>
            <h3>Barrio Residencial</h3>
            <p>
              Estos confortables y amplios apartamentos están situados en un barrio residencial tranquilo, 
              ideal para descansar y disfrutar de tu estadía.
            </p>
          </div>

          <div className="info-card">
            <div className="card-icon">💜</div>
            <h3>Nuestra Misión</h3>
            <p>
              Nuestra principal premisa es ofrecer al huésped un lugar donde descansar, sentirse cómodo 
              y brindar una amigable atención personalizada.
            </p>
          </div>
        </div>

        <div className="destacados-container">
          <div className="highlight-box">
            <div className="highlight-icon">💼</div>
            <div className="highlight-content">
              <h3>Descuentos Especiales</h3>
              <p>Descuentos especiales a empresas para alojamiento de sus trabajadores.</p>
            </div>
          </div>

          <div className="policy-box">
            <div className="policy-icon">🚫</div>
            <div className="policy-content">
              <h4>Política</h4>
              <p>No se aceptan animales</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Informacion
