import React from 'react';
import { partners } from '../data/mockData';

const PartnersSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-bold text-sm tracking-wider uppercase">Apoio</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2 mb-4">
            Parceiros e <span className="bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">Patrocinadores</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Empresas que acreditam e apoiam a Portuguesa-RJ
          </p>
        </div>

        {/* Partners Marquee */}
        <div className="relative overflow-hidden">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>

          {/* Scrolling Container */}
          <div className="flex animate-scroll-partners hover:pause">
            {/* First Set */}
            {partners.map((partner, index) => (
              <div
                key={`partner-1-${index}`}
                className="flex-shrink-0 mx-8 grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-20 w-auto object-contain"
                />
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {partners.map((partner, index) => (
              <div
                key={`partner-2-${index}`}
                className="flex-shrink-0 mx-8 grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-20 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Become Partner CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-50 to-red-50 rounded-3xl p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Quer ser nosso parceiro?
            </h3>
            <p className="text-gray-600 mb-6">
              Faça parte da história da Portuguesa e aumente a visibilidade da sua marca
            </p>
            <button className="bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Entre em Contato
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
