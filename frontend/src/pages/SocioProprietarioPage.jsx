import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { socioProprietarioData, heroImages } from '../data/mockData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Crown, Check, Users, Building, CreditCard, FileText } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const SocioProprietarioPage = () => {
  const { toast } = useToast();
  const [dependentes, setDependentes] = useState(0);

  const handleBecomeOwner = () => {
    toast({
      title: "Interesse registrado!",
      description: "Em breve nossa equipe entrará em contato para finalizar seu título de sócio proprietário.",
    });
  };

  const calcularTotal = () => {
    const entrada = socioProprietarioData.entrada;
    const parcelas = socioProprietarioData.parcelas.quantidade * socioProprietarioData.parcelas.valor;
    const taxas = socioProprietarioData.taxas.carteirinha + socioProprietarioData.taxas.exame;
    return entrada + parcelas + taxas;
  };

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
            <div className="flex items-center justify-center mb-4">
              <Crown className="h-10 w-10 text-yellow-400 mr-3" />
              <span className="text-yellow-400 font-bold text-sm tracking-wider uppercase">Título Exclusivo</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Sócio <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">Proprietário</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Faça parte da história como proprietário do clube com direitos exclusivos
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Left Side - Pricing */}
              <div>
                <Card className="border-4 border-yellow-500 shadow-2xl overflow-hidden">
                  <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-6 text-center">
                    <Crown className="h-16 w-16 text-white mx-auto mb-4" />
                    <h2 className="text-3xl font-black text-white mb-2">
                      {socioProprietarioData.title}
                    </h2>
                    <div className="flex items-baseline justify-center">
                      <span className="text-5xl font-black text-white">
                        R$ {socioProprietarioData.totalValue.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-yellow-100 mt-2">Valor do Título</p>
                  </div>

                  <CardContent className="p-8 space-y-6">
                    {/* Titular */}
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <FileText className="h-5 w-5 text-green-600 mr-2" />
                        Titular
                      </h3>
                      <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between">
                          <span className="text-gray-700">Entrada</span>
                          <span className="font-bold text-green-600">R$ {socioProprietarioData.entrada.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Mais {socioProprietarioData.parcelas.quantidade}x de</span>
                          <span className="font-bold text-green-600">R$ {socioProprietarioData.parcelas.valor.toFixed(2)}</span>
                        </div>
                        <div className="border-t pt-3 space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Carteirinha</span>
                            <span className="font-semibold">R$ {socioProprietarioData.taxas.carteirinha.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Exame</span>
                            <span className="font-semibold">R$ {socioProprietarioData.taxas.exame.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="border-t pt-3">
                          <div className="flex justify-between">
                            <span className="text-gray-700 font-semibold">Mensalidade após quitar o carnê</span>
                            <span className="font-bold text-red-600">R$ {socioProprietarioData.mensalidadeTitular.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Dependente */}
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <Users className="h-5 w-5 text-green-600 mr-2" />
                        Dependente
                      </h3>
                      <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between">
                          <span className="text-gray-700">Mensalidade</span>
                          <span className="font-bold text-green-600">R$ {socioProprietarioData.dependente.mensalidade.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Carteirinha</span>
                          <span className="font-semibold">R$ {socioProprietarioData.dependente.carteirinha.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Exame (válido {socioProprietarioData.dependente.exameValidade})</span>
                          <span className="font-semibold">R$ {socioProprietarioData.dependente.exame.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button
                        onClick={handleBecomeOwner}
                        className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-bold py-6 text-lg shadow-xl"
                      >
                        <Crown className="mr-2 h-5 w-5" />
                        Quero ser Sócio Proprietário
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Side - Benefits & Rules */}
              <div className="space-y-8">
                {/* Benefits */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Building className="h-6 w-6 text-green-600 mr-3" />
                    Benefícios Exclusivos
                  </h3>
                  <div className="space-y-3">
                    {socioProprietarioData.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                        <Check className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rules */}
                <div className="bg-gradient-to-br from-green-50 to-red-50 p-8 rounded-xl">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Regras e Condições</h3>
                  <ul className="space-y-4">
                    {socioProprietarioData.regras.map((regra, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-green-600 to-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold mr-3 mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-gray-700">{regra}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact CTA */}
                <Card className="border-2 border-green-600 shadow-xl">
                  <CardContent className="p-6 text-center">
                    <CreditCard className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Formas de Pagamento
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Aceitamos diversas formas de pagamento. Entre em contato para mais informações.
                    </p>
                    <Button
                      onClick={() => window.open('https://wa.me/5521984880953', '_blank')}
                      className="bg-green-600 hover:bg-green-700 text-white font-semibold"
                    >
                      Falar com Atendimento
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SocioProprietarioPage;