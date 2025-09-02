import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FreeAdvice from './components/FreeAdvice';
import PremiumServices from './components/PremiumServices';
import SymptomChecker from './components/SymptomChecker';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <FreeAdvice />
      <SymptomChecker />
      <PremiumServices />
      <Footer />
    </div>
  );
}

export default App;