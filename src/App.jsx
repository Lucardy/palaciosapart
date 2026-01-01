import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Informacion from './components/Informacion'
import Servicios from './components/Servicios'
import Galeria from './components/Galeria'
import Ubicacion from './components/Ubicacion'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import WhatsAppFloat from './components/WhatsAppFloat'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Informacion />
      <Servicios />
      <Galeria />
      <Ubicacion />
      <Contacto />
      <Footer />
      <ScrollToTop />
      <WhatsAppFloat />
    </div>
  )
}

export default App
