// Phazeit Landing Page App Component
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurProducts from './components/OurProducts';
import DashboardPreview from './components/DashboardPreview';
import ProblemSolution from './components/ProblemSolution';
import Features from './components/Features';
import Workflow from './components/Workflow';
import Comparison from './components/Comparison';
import ImpactAndUseCases from './components/ImpactAndUseCases';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import About from './components/About';
import FAQ from './components/FAQ';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <OurProducts />
        
        {/* Subtle separator */}
        <div className="max-w-7xl mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12"></div>
        
        {/* <DashboardPreview /> */}
        <ProblemSolution />
        
        {/* Subtle separator */}
        <div className="max-w-7xl mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12"></div>
        
        <Features />
        
        <div className="max-w-7xl mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12"></div>
        
        <Workflow />
        <Comparison />
        
        <div className="max-w-7xl mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12"></div>
        <About />

        <div className="max-w-7xl mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12"></div>
        <FAQ />
        
        {/* <ImpactAndUseCases /> */}
        {/* <Testimonials /> */}
        {/* <Pricing /> */}
      </main>

      <Footer />
    </div>
  );
}

export default App;
