import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { clubInfo, nextMatch } from '../data/mockData';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [yearsCount, setYearsCount] = useState(0);
  const currentYear = new Date().getFullYear();
  const yearsActive = currentYear - 1924;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = yearsActive / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= yearsActive) {
        setYearsCount(yearsActive);
        clearInterval(timer);
      } else {
        setYearsCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [yearsActive]);

  const matchDate = new Date(nextMatch.date);
  const formattedDate = matchDate.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
  const formattedTime = matchDate.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/okq1pgyl_image.png')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        {/* Main Title */}
        <div className="space-y-6 mb-12">
          <div className="inline-block">
            <span className="text-green-400 font-bold text-xl tracking-wider animate-fade-in">
              O CORAÇÃO DE PORTUGAL
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight">
            <span className="inline-block animate-slide-up">
              <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">BATE</span>{' '}
              <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">FORTE</span>
            </span>
            <br />
            <span className="text-white inline-block animate-slide-up" style={{ animationDelay: '0.2s' }}>
              NO BRASIL
            </span>
          </h1>

          {/* Years Counter */}
          <div className="flex items-center justify-center space-x-4 py-8">
            <div className="relative">
              <div className="text-7xl md:text-9xl font-black bg-gradient-to-r from-green-400 via-green-500 to-red-500 bg-clip-text text-transparent">
                {yearsCount}
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-red-500 blur-2xl opacity-30"></div>
            </div>
            <div className="text-left">
              <div className="text-2xl md:text-3xl font-bold text-white">ANOS</div>
              <div className="text-lg md:text-xl text-gray-300">de Glória</div>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
            Tradição, paixão e história desde 1924
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <Link to="/seja-socio">
            <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold px-8 py-6 text-lg rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-105">
              Seja Sócio
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/socio-torcedor">
            <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-6 text-lg rounded-full shadow-2xl hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105">
              Sócio Torcedor
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        {/* Next Match Card */}
        <div className="max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.8s' }}>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-8 shadow-2xl hover:shadow-green-500/20 transition-all duration-300 transform hover:scale-105">
            <div className="text-green-400 font-bold mb-4 flex items-center justify-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>PRÓXIMO JOGO</span>
            </div>
            
            <div className="flex items-center justify-between mb-6">
              {/* Home Team */}
              <div className="flex-1 text-center">
                <img
                  src={nextMatch.homeTeam.logo}
                  alt={nextMatch.homeTeam.name}
                  className="h-20 w-20 object-contain mx-auto mb-2"
                />
                <p className="text-white font-bold">{nextMatch.homeTeam.name}</p>
              </div>

              {/* VS */}
              <div className="px-6">
                <div className="text-4xl font-black text-white">VS</div>
              </div>

              {/* Away Team */}
              <div className="flex-1 text-center">
                <img
                  src={nextMatch.awayTeam.logo}
                  alt={nextMatch.awayTeam.name}
                  className="h-20 w-20 object-contain mx-auto mb-2"
                />
                <p className="text-white font-bold">{nextMatch.awayTeam.name}</p>
              </div>
            </div>

            <div className="border-t border-white/20 pt-4 space-y-2">
              <div className="flex items-center justify-center space-x-2 text-gray-300">
                <Calendar className="h-4 w-4" />
                <span>{formattedDate} às {formattedTime}</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-gray-300">
                <MapPin className="h-4 w-4" />
                <span>{nextMatch.venue}</span>
              </div>
              <div className="mt-4">
                <span className="inline-block bg-gradient-to-r from-green-500 to-red-500 text-white text-sm font-bold px-4 py-2 rounded-full">
                  {nextMatch.competition}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
