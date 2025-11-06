'use client';
import React from 'react';
import TopBar from './TopBar';
import Navbar from './Navbar';
import Hero from './Hero';
import ClientLogos from './ClientLogos';
import Solutions from './Solutions';
import Metrics from './Metrics';
import CaseStudies from './CaseStudies';
import Testimonials from './Testimonials';
import Process from './Process';
import ContactSection from './ContactSection';
import FinalCTA from './FinalCTA';
import Footer from './Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Navbar />
      <Hero />
      <ClientLogos />
      <Solutions />
      <Metrics />
      <CaseStudies />
      <Testimonials />
      <Process />
      <ContactSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}
