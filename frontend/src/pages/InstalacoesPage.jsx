import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { heroImages } from '../data/mockData';
import { Waves, Dumbbell, UtensilsCrossed, Calendar } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const InstalacoesPage = () => {
  const facilities = [
    {
      icon: Waves,
      title: 'Piscina Olímpica',
      description: 'Piscina aquecida de 50m, ideal para natação e hidroginástica',
      image: heroImages.poolOlympic
    },
    {
      icon: Waves,
      title: 'Piscina Recreativa',
      description: 'Área para lazer familiar com toboágua e piscina infantil',
      image: heroImages.pool
    },
    {
      icon: Dumbbell,
      title: 'Academia de Musculação',
      description: 'Equipamentos modernos e profissionais qualificados',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48'
    },
    {
      icon: UtensilsCrossed,
      title: 'Churrasqueiras',
      description: 'Espaço para confraternizações com toda a família',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="relative h-80 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${heroImages.pool}')` }}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <Calendar className="h-12 w-12 text-green-400 mx-auto mb-4" />
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Nossas <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">Instalações</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Infraestrutura completa para toda a família
            </p>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <Card key={index} className="overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className="relative h-64">
                    <img src={facility.image} alt={facility.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <Icon className="h-8 w-8 text-white mb-2" />
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{facility.title}</h3>
                    <p className="text-gray-600">{facility.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default InstalacoesPage;
