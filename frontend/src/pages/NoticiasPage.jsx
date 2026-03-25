import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NewsSection from '../components/NewsSection';
import { news } from '../data/mockData';
import { Newspaper } from 'lucide-react';

const NoticiasPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-80 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${news[0].image}')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <div className="flex items-center justify-center mb-4">
              <Newspaper className="h-8 w-8 text-red-400 mr-3" />
              <span className="text-red-400 font-bold text-sm tracking-wider uppercase">Imprensa</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Notícias da <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">Lusa</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Fique por dentro de todas as novidades do clube
            </p>
          </div>
        </div>
      </div>

      {/* News Content */}
      <div className="py-16">
        <NewsSection />
      </div>

      {/* Categories */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Categorias
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['Contratações', 'Renovações', 'Jogos', 'Parcerias', 'Eventos', 'Entrevistas', 'Bastidores', 'Comunidade'].map((category) => (
              <div
                key={category}
                className="bg-white rounded-lg p-4 text-center hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
              >
                <p className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                  {category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default NoticiasPage;