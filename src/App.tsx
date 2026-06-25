/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Expertise from './components/Expertise';
import Gallery from './components/Gallery';
import Estimator from './components/Estimator';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const contactFormRef = useRef<HTMLDivElement | null>(null);

  const scrollToEstimator = () => {
    const el = document.getElementById('estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    if (contactFormRef.current) {
      contactFormRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="bg-cream min-h-screen text-charcoal font-sans antialiased selection:bg-terracotta/20 selection:text-terracotta">
      {/* Structural header navigation */}
      <Navbar onQuoteClick={scrollToEstimator} />
      
      {/* Master Section blocks */}
      <main>
        <Hero onQuoteClick={scrollToEstimator} onBookClick={scrollToContact} />
        <Services onQuoteClick={scrollToEstimator} />
        <Expertise />
        <Gallery />
        <Estimator />
        <Testimonials />
        <FAQ />
        <ContactForm formRef={contactFormRef} />
      </main>

      {/* Primary footer layout */}
      <Footer />
    </div>
  );
}
