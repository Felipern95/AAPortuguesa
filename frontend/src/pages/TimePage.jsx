import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PlayersSection from '../components/PlayersSection';
import { players } from '../data/mockData';
import { Users } from 'lucide-react';

const TimePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-80 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/okq1pgyl_image.png')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <div className="flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-green-400 mr-3" />
              <span className="text-green-400 font-bold text-sm tracking-wider uppercase">Elenco 2026</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Nosso <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">Time</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Conheça os guerreiros que defendem as cores rubro-verdes
            </p>
          </div>
        </div>
      </div>

      {/* Technical Staff Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Comissão Técnica
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">CC</span>
              </div>
              <h3 className="font-bold text-gray-900">Caio Couto</h3>
              <p className="text-sm text-green-600">Técnico</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">AT</span>
              </div>
              <h3 className="font-bold text-gray-900">Auxiliar Técnico</h3>
              <p className="text-sm text-green-600">Assistente</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">PF</span>
              </div>
              <h3 className="font-bold text-gray-900">Preparador Físico</h3>
              <p className="text-sm text-green-600">Condicionamento</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">TG</span>
              </div>
              <h3 className="font-bold text-gray-900">Treinador de Goleiros</h3>
              <p className="text-sm text-green-600">Especialista</p>
            </div>
          </div>
        </div>
      </div>

      {/* Players Section */}
      <PlayersSection />

      {/* Stats Section */}
      <div className="bg-gradient-to-br from-green-50 to-red-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Estatísticas do Elenco
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-black text-green-600 mb-2">{players.length}</div>
              <p className="text-gray-700 font-semibold">Jogadores</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-red-600 mb-2">
                {players.reduce((sum, p) => sum + p.games, 0)}
              </div>
              <p className="text-gray-700 font-semibold">Jogos</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-green-600 mb-2">
                {players.reduce((sum, p) => sum + p.goals, 0)}
              </div>
              <p className="text-gray-700 font-semibold">Gols</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-red-600 mb-2">26</div>
              <p className="text-gray-700 font-semibold">Idade Média</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TimePage;