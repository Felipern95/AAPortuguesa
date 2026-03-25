import React from 'react';
import { Card, CardContent } from './ui/card';
import { Calendar, TrendingUp, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { news } from '../data/mockData';

const NewsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-red-600 font-bold text-sm tracking-wider uppercase">Notícias</span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2">
              Últimas <span className="bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">Novidades</span>
            </h2>
          </div>
          <Button variant="outline" className="hidden md:flex border-2 hover:border-green-600 hover:text-green-600 font-semibold rounded-full">
            Ver Todas
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Featured News (Large Card) */}
        <div className="mb-8">
          <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img
                  src={news[0].image}
                  alt={news[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                <div className="absolute top-6 left-6">
                  <span className="bg-gradient-to-r from-green-600 to-red-600 text-white text-sm font-bold px-4 py-2 rounded-full">
                    {news[0].category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date(news[0].date).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric'
                  })}
                </div>
                
                <h3 className="text-3xl font-black text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">
                  {news[0].title}
                </h3>
                
                <p className="text-gray-600 text-lg mb-6">
                  {news[0].excerpt}
                </p>

                <Button className="w-fit bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white font-semibold group/btn">
                  Ler Mais
                  <ChevronRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.slice(1).map((item, index) => {
            return (
              <Card
                key={item.id}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center text-gray-500 text-xs mb-3">
                    <Calendar className="h-3 w-3 mr-2" />
                    {new Date(item.date).toLocaleDateString('pt-BR')}
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {item.excerpt}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="border-2 hover:border-green-600 hover:text-green-600 font-semibold rounded-full">
            Ver Todas as Notícias
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
