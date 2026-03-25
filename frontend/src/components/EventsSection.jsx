import React from 'react';
import { Card, CardContent } from './ui/card';
import { Calendar, MapPin, Tag, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { events } from '../data/mockData';

const EventsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-bold text-sm tracking-wider uppercase">Agenda</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2 mb-4">
            Próximos <span className="bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">Eventos</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Participe dos eventos e atividades que fazem da Portuguesa uma família
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {events.map((event, index) => {
            const eventDate = new Date(event.date);
            const day = eventDate.getDate();
            const month = eventDate.toLocaleDateString('pt-BR', { month: 'short' });
            const time = eventDate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

            return (
              <Card
                key={event.id}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Date Badge */}
                  <div className="absolute top-4 left-4 bg-white rounded-xl shadow-lg p-3 text-center">
                    <div className="text-3xl font-black text-gray-900">{day}</div>
                    <div className="text-sm font-bold text-gray-600 uppercase">{month}</div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-green-600 to-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {event.category}
                    </span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                    {event.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-2 text-green-600" />
                      {time}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-2 text-red-600" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Tag className="h-4 w-4 mr-2 text-green-600" />
                      {event.price}
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white font-semibold group/btn">
                    Mais Informações
                    <ChevronRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button variant="outline" size="lg" className="border-2 border-gray-300 hover:border-green-600 hover:text-green-600 font-semibold px-8 rounded-full transition-all duration-300">
            Ver Todos os Eventos
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
