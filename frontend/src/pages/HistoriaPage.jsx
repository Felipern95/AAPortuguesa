import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { historyTimeline } from '../data/mockData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Calendar } from 'lucide-react';

const HistoriaPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/72vu7isj_image.png')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <span className="text-green-400 font-bold text-sm tracking-wider uppercase">Nossa Trajetória</span>
            <h1 className="text-5xl md:text-7xl font-black text-white mt-4 mb-6">
              100 Anos de <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">História</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Uma jornada de glória, paixão e tradição que começou em 1924
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto">
          {/* Introduction */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              De Comerciantes Portugueses a Clube Centenário
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Fundada por imigrantes portugueses em 17 de dezembro de 1924, a Associação Atlética Portuguesa do Rio de Janeiro nasceu do sonho de criar um espaço para a comunidade lusitana no Brasil. Ao longo de um século, o clube se consolidou como um dos pilares do futebol carioca e um centro social de excelência.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 via-red-500 to-green-500"></div>

            {historyTimeline.map((item, index) => (
              <div
                key={index}
                className={`relative mb-16 ${
                  index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:text-right'
                }`}
              >
                <div className="flex items-center mb-4">
                  {/* Timeline Dot */}
                  <div className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-16 h-16 bg-gradient-to-br from-green-600 to-red-600 rounded-full flex items-center justify-center shadow-xl z-10 ${
                    index % 2 === 0 ? '' : 'md:order-2'
                  }`}>
                    <span className="text-white font-bold text-xs">{item.year}</span>
                  </div>

                  {/* Content */}
                  <div className={`ml-28 md:ml-0 ${
                    index % 2 === 0 ? 'md:pr-24' : 'md:pl-24'
                  } w-full`}>
                    <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
                      <div className="relative h-48 overflow-hidden rounded-t-lg">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center text-white mb-2">
                            <Calendar className="h-4 w-4 mr-2" />
                            <span className="font-bold">{item.year}</span>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Achievements Section */}
          <div className="mt-20 bg-gradient-to-br from-green-50 to-red-50 rounded-3xl p-8 md:p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Conquistas e Títulos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-5xl font-black bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent mb-2">
                  5
                </div>
                <p className="text-gray-700 font-semibold">Campeonatos Cariocas da Segunda Divisão</p>
                <p className="text-sm text-gray-500 mt-1">1939, 1940, 1996, 2000, 2003</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent mb-2">
                  4
                </div>
                <p className="text-gray-700 font-semibold">Copas Rio</p>
                <p className="text-sm text-gray-500 mt-1">2000, 2016, 2023, 2025</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent mb-2">
                  100+
                </div>
                <p className="text-gray-700 font-semibold">Anos de Tradição</p>
                <p className="text-sm text-gray-500 mt-1">Desde 1924</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HistoriaPage;