import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { heroImages } from '../data/mockData';
import { Building2, MapPin, Calendar, Users } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const EstadioPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${heroImages.stadiumField}')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <Building2 className="h-12 w-12 text-green-400 mx-auto mb-4" />
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Estádio <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">Luso-Brasileiro</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Nossa casa. Nossa força. Nossa história desde 1965.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="bg-green-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-bold text-2xl text-gray-900 mb-1">12.000</h3>
                <p className="text-gray-600 text-sm">Capacidade</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="bg-red-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="font-bold text-2xl text-gray-900 mb-1">1965</h3>
                <p className="text-gray-600 text-sm">Inauguração</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="bg-green-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-bold text-2xl text-gray-900 mb-1">105x68m</h3>
                <p className="text-gray-600 text-sm">Dimensões do Campo</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="bg-red-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="font-bold text-2xl text-gray-900 mb-1">Ilha</h3>
                <p className="text-gray-600 text-sm">Ilha do Governador</p>
              </CardContent>
            </Card>
          </div>

          {/* History */}
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">História do Estádio</h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p className="mb-4">
                O Estádio Luso-Brasileiro foi inaugurado em 1965, tornando-se a casa oficial da Associação Atlética Portuguesa. Localizado na Ilha do Governador, no Rio de Janeiro, o estádio foi construído após a aquisição da antiga área do Jockey Club Guanabara em 1962.
              </p>
              <p className="mb-4">
                Com capacidade para 12.000 torcedores, o estádio já foi palco de grandes conquistas e momentos históricos do clube, incluindo a vitória por 2x1 contra o Real Madrid em 1969, um dos momentos mais marcantes da história da Lusa Carioca.
              </p>
              <p>
                O estádio passou por diversas reformas e modernizações ao longo dos anos, sempre mantendo sua essência e a energia contagiante da torcida rubro-verde. É aqui que a paixão portuguesa pulsa forte no coração do Rio de Janeiro.
              </p>
            </div>
          </div>

          {/* Facilities */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Estrutura</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { title: 'Arquibancadas', description: 'Capacidade para 12.000 pessoas' },
                { title: 'Vestiários', description: 'Modernos vestiários para equipes' },
                { title: 'Iluminação', description: 'Sistema completo para jogos noturnos' },
                { title: 'Placar Eletrônico', description: 'Tecnologia moderna de pontuação' },
                { title: 'Camarotes', description: 'Espaços VIP para convidados' },
                { title: 'Lanchonetes', description: 'Praça de alimentação completa' }
              ].map((facility, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{facility.title}</h3>
                    <p className="text-gray-600">{facility.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="bg-gradient-to-br from-green-50 to-red-50 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Como Chegar</h2>
            <div className="text-gray-700 space-y-4">
              <div>
                <h3 className="font-bold text-lg mb-2">Endereço:</h3>
                <p>Rua Haroldo Lobo, 400 - Ilha do Governador - Rio de Janeiro/RJ</p>
                <p>CEP: 21.932-580</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Transporte Público:</h3>
                <p>- Ônibus: Linhas 324, 397, 398, 399 (para Ilha do Governador)</p>
                <p>- BRT: Estação Jardim Oceano + ônibus integrado</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">De Carro:</h3>
                <p>Estacionamento disponível para sócios e visitantes</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default EstadioPage;