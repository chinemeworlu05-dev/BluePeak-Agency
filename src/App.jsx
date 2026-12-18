import { useEffect, useRef } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Vision from './components/Vision';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const CALENDAR_BOOKING_URL = 'https://cal.com/bluepeakrules-65ovk4';

export default function App() {
  const contactNameRef = useRef(null);

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    window.setTimeout(() => {
      contactNameRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleBookCall = () => {
    if (CALENDAR_BOOKING_URL) {
      window.open(CALENDAR_BOOKING_URL, '_blank', 'noopener,noreferrer');
      return;
    }

    handleScrollToContact();
  };

  return (
    <div className="page-root">
      <div className="ambient-canvas" aria-hidden="true">
        <div className="ambient-orb ambient-orb--top" />
        <div className="ambient-orb ambient-orb--mid" />
        <div className="ambient-orb ambient-orb--bottom" />
      </div>

      <Navbar />

      <Hero onBookCall={handleBookCall} />

      <main>
        <Services />
        <Vision onClaimSlot={handleScrollToContact} />
        <About />
        <Contact nameInputRef={contactNameRef} onBookCall={handleBookCall} />
      </main>

      <Footer />
    </div>
  );
}
