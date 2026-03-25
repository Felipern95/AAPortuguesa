import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PartnersSection from '../components/PartnersSection';
import { Handshake } from 'lucide-react';

const ParceirosPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Handshake className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Nossos Parceiros</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Empresas que acreditam e apoiam a Portuguesa-RJ
            </p>
          </div>
        </div>
      </div>

      <PartnersSection />

      <Footer />
    </div>
  );
};

export default ParceirosPage;
