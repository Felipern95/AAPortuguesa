import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MembershipSection from '../components/MembershipSection';
import { heroImages } from '../data/mockData';
import { UserPlus, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const SejaIsSocioPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${heroImages.pool}')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <div className="flex items-center justify-center mb-4">
              <UserPlus className="h-8 w-8 text-green-400 mr-3" />
              <span className="text-green-400 font-bold text-sm tracking-wider uppercase">Associe-se</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Seja <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">Sócio</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Faça parte da família Portuguesa e desfrute de todos os benefícios exclusivos
            </p>
          </div>
        </div>
      </div>

      {/* Why Join Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Sócio Proprietário Banner */}
          <div className="max-w-5xl mx-auto mb-16">
            <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative z-10">
                <Crown className="h-16 w-16 text-white mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                  Quer ser DONO do clube?
                </h2>
                <p className="text-yellow-100 text-lg mb-6 max-w-2xl mx-auto">
                  Conheça o Título de Sócio Proprietário e tenha direito a voto, participação nos lucros e muito mais!
                </p>
                <Link to="/socio-proprietario">
                  <Button className="bg-white text-yellow-600 hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                    <Crown className="mr-2 h-5 w-5" />
                    Conhecer Sócio Proprietário
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Por que ser sócio da Portuguesa?
            </h2>
            <p className="text-lg text-gray-600">
              Mais de 100 anos de história, tradição e excelência. Junte-se a milhares de associados que já fazem parte desta família.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center mb-6">
                <span className="text-white text-2xl">🏊</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Infraestrutura Completa</h3>
              <p className="text-gray-600">
                Piscinas olímpicas, academia moderna, quadras poliesportivas, churrasqueiras e muito mais para você e sua família.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center mb-6">
                <span className="text-white text-2xl">⚽</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Atividades Esportivas</h3>
              <p className="text-gray-600">
                Escolinhas de futebol, natação, hidroginástica e diversas modalidades para todas as idades.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-red-600 rounded-full flex items-center justify-center mb-6">
                <span className="text-white text-2xl">🎉</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Eventos Exclusivos</h3>
              <p className="text-gray-600">
                Participe de festas, bailes, torneios e eventos especiais com descontos e prioridade.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-green-600 rounded-full flex items-center justify-center mb-6">
                <span className="text-white text-2xl">👨‍👩‍👧‍👦</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ambiente Familiar</h3>
              <p className="text-gray-600">
                Um espaço acolhedor onde toda a família é bem-vinda e pode criar memórias inesquecíveis.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Membership Plans */}
      <MembershipSection />

      {/* Facilities Gallery */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Nossas Instalações
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="relative h-64 rounded-xl overflow-hidden group">
              <img
                src={heroImages.stadium}
                alt="Estádio"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-xl font-bold">Estádio Luso-Brasileiro</h3>
                <p className="text-gray-200 text-sm">Capacidade: 12.000 pessoas</p>
              </div>
            </div>

            <div className="relative h-64 rounded-xl overflow-hidden group">
              <img
                src={heroImages.pool}
                alt="Piscina"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-xl font-bold">Piscina Olímpica</h3>
                <p className="text-gray-200 text-sm">50 metros aquecida</p>
              </div>
            </div>

            <div className="relative h-64 rounded-xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1758304481749-56fe042af8ef"
                alt="Academia"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-xl font-bold">Academia Completa</h3>
                <p className="text-gray-200 text-sm">Equipamentos modernos</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SejaIsSocioPage;