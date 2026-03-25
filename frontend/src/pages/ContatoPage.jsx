import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactSection from '../components/ContactSection';
import { Mail } from 'lucide-react';

const ContatoPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-80 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1606151595697-648a9a840cdc')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <div className="flex items-center justify-center mb-4">
              <Mail className="h-8 w-8 text-green-400 mr-3" />
              <span className="text-green-400 font-bold text-sm tracking-wider uppercase">Fale Conosco</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Entre em <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">Contato</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Estamos aqui para ouvir você. Tire suas dúvidas e compartilhe suas ideias
            </p>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <ContactSection />

      <Footer />
    </div>
  );
};

export default ContatoPage;
