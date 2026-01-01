import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Palacios Apart</h3>
            <p>Departamentos amoblados con cochera</p>
            <p>Sunchales, Santa Fe</p>
          </div>
          <div className="footer-section">
            <h4>Contacto</h4>
            <p>Tel: (03493) 669895</p>
            <p>Calle Alfredo Palacios 880</p>
            <p>Sunchales, Santa Fe</p>
          </div>
          <div className="footer-section">
            <h4>Información</h4>
            <p>Alquiler por día o semanas</p>
            <p>Descuentos a empresas</p>
            <p>No se aceptan animales</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Palacios Apart. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

