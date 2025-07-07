import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function ClinicVidaPlena() {
  const [isContactSubmitted, setIsContactSubmitted] = useState(false);

  const handleContactSubmit = (formData) => {
    console.log('Datos del formulario de contacto:', formData);
    setIsContactSubmitted(true);
    
    // Resetear el estado después de 3 segundos
    setTimeout(() => {
      setIsContactSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Team />
      <Contact onSubmit={handleContactSubmit} isSubmitted={isContactSubmitted} />
      <Footer />
    </div>
  );
} 