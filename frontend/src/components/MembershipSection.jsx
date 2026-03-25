import React from 'react';
import { Card, CardContent } from './ui/card';
import { Building2, Trophy, Percent, Heart, Users, Check, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { benefits } from '../data/mockData';

const iconMap = {
  Building2,
  Trophy,
  Percent,
  Heart
};

const MembershipSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-red-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-200 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-red-600 font-bold text-sm tracking-wider uppercase">Associe-se</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2 mb-4">
            Seja <span className="bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">Sócio</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Faça parte da nossa história centenária e aproveite benefícios exclusivos!
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1606151595697-648a9a840cdc"
              alt="Membros do clube"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-3xl md:text-4xl font-black mb-2">
                100 Anos de Tradição
              </h3>
              <p className="text-lg text-gray-200">
                Mais de 5.000 associados fazem parte da família Portuguesa
              </p>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon];
            return (
              <Card
                key={index}
                className="group border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="bg-gradient-to-br from-green-500 to-red-500 rounded-2xl p-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
          {/* Basic Plan */}
          <Card className="border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Individual</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-black text-green-600">R$ 120</span>
                  <span className="text-gray-500 ml-2">/mês</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {['Acesso às instalações', 'Academia e piscinas', 'Desconto em eventos', 'Estacionamento'].map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600">
                    <Check className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold">
                Escolher Plano
              </Button>
            </CardContent>
          </Card>

          {/* Premium Plan (Featured) */}
          <Card className="border-2 border-green-600 shadow-2xl transform scale-105 relative">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <span className="bg-gradient-to-r from-green-600 to-red-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                MAIS POPULAR
              </span>
            </div>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Familiar</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-black bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">R$ 280</span>
                  <span className="text-gray-500 ml-2">/mês</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Até 4 pessoas</p>
              </div>
              <ul className="space-y-3 mb-8">
                {['Todos os benefícios Individual', 'Até 4 dependentes', 'Prioridade em eventos', 'Churrasqueiras', 'Escolinhas de esportes'].map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600">
                    <Check className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white font-bold">
                Escolher Plano
              </Button>
            </CardContent>
          </Card>

          {/* Premium Plus Plan */}
          <Card className="border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Empresarial</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-black text-red-600">R$ 600</span>
                  <span className="text-gray-500 ml-2">/mês</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Até 10 pessoas</p>
              </div>
              <ul className="space-y-3 mb-8">
                {['Todos os benefícios Familiar', 'Até 10 dependentes', 'Salão de festas', 'Desconto de 20%', 'Acesso VIP'].map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600">
                    <Check className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold">
                Escolher Plano
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-600 mb-6">
            Tem dúvidas? Entre em contato conosco para mais informações
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white font-bold px-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Fale Conosco
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-gray-300 hover:border-green-600 hover:text-green-600 font-semibold px-8 rounded-full">
              Ver Instalações
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;
