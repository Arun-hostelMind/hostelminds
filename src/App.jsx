import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import ProjectStore from './components/ProjectStore';
import ContactForm from './components/ContactForm';
import FAQs from './components/FAQs';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Artificial delay to show off the 3D loader and wait for assets
    const timer = setTimeout(() => {
      setIsLoading(false);
      
      // Initialize AOS after preloader hides
      setTimeout(() => {
        AOS.init({
          duration: 1000,
          once: false,
          offset: 50,
        });
        AOS.refresh();
      }, 100);
    }, 2000); // 2 second loading screen

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Preloader isLoading={isLoading} />
      <CustomCursor />
      <Header />
      <main style={{ minHeight: '100vh' }}>
        <Hero />
        <Services />
        <ProjectStore />
        <FAQs />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
