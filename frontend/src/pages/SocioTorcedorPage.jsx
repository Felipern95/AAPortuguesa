import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { torcedorPlans, heroImages } from '../data/mockData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Heart, Check, Trophy, Gift, CreditCard } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const SocioTorcedorPage = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const { toast } = useToast();

  const handleSubscribe = (plan) => {
    setSelectedPlan(plan);
    toast({
      title: "Plano selecionado!",
      description: `Você escolheu o plano ${plan.name}. Em breve você será redirecionado para o pagamento.`,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${heroImages.bannerPlayers}')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <div className="flex items-center justify-center mb-4">
              <Heart className="h-8 w-8 text-red-400 mr-3 fill-red-400" />
              <span className="text-red-400 font-bold text-sm tracking-wider uppercase">Apoie o Clube</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Sócio <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">Torcedor</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Apoie a Portuguesa e ganhe benefícios exclusivos onde você estiver
            </p>
          </div>
        </div>
      </div>

      {/* Benefits Overview */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Por que ser Sócio Torcedor?
            </h2>
            <p className="text-lg text-gray-600">
              O programa Sócio Torcedor é a maneira perfeita de apoiar o clube e receber vantagens exclusivas, mesmo se você não pode frequentar o clube fisicamente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Prioridade</h3>
              <p className="text-sm text-gray-600">Compra antecipada de ingressos para todos os jogos</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Descontos</h3>
              <p className="text-sm text-gray-600">Até 40% de desconto na loja oficial</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Carteirinha</h3>
              <p className="text-sm text-gray-600">Carteirinha digital exclusiva de sócio</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-white fill-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Apoio</h3>
              <p className="text-sm text-gray-600">Ajude o clube a crescer e conquistar títulos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Escolha seu Plano
            </h2>
            <p className="text-lg text-gray-600">
              Todos os planos incluem benefícios exclusivos. Escolha o ideal para você!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {torcedorPlans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative overflow-hidden border-2 ${
                  plan.popular ? 'border-green-500 shadow-2xl scale-105' : 'border-gray-200 shadow-lg'
                } hover:shadow-2xl transition-all duration-500`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-green-600 to-red-600 text-white text-center py-2 text-sm font-bold">
                    MAIS POPULAR
                  </div>
                )}
                
                <CardContent className={`p-8 ${plan.popular ? 'pt-16' : ''}`}>
                  {/* Plan Icon */}
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ backgroundColor: plan.color + '20' }}
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: plan.color }}
                    >
                      <Trophy className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Plan Name */}
                  <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-black" style={{ color: plan.color }}>
                        R$ {plan.price.toFixed(2)}
                      </span>
                      <span className="text-gray-500 ml-2">/mês</span>
                    </div>
                  </div>

                  {/* Benefits */}
                  <ul className="space-y-3 mb-8">
                    {plan.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 flex-shrink-0 mr-3 mt-0.5" style={{ color: plan.color }} />
                        <span className="text-gray-700 text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    onClick={() => handleSubscribe(plan)}
                    className="w-full font-bold py-6 text-lg"
                    style={{
                      background: plan.popular
                        ? 'linear-gradient(to right, #00843D, #E30613)'
                        : plan.color,
                      color: 'white'
                    }}
                  >
                    Assinar Agora
                  </Button>

                  <p className="text-center text-xs text-gray-500 mt-4">
                    Cancele quando quiser
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Perguntas Frequentes
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: 'Como funciona o programa Sócio Torcedor?',
                a: 'Você escolhe um plano mensal, recebe sua carteirinha digital e passa a ter acesso a todos os benefícios exclusivos do seu plano.'
              },
              {
                q: 'Posso cancelar a qualquer momento?',
                a: 'Sim! Não há fidelidade. Você pode cancelar sua assinatura quando quiser.'
              },
              {
                q: 'Como recebo minha carteirinha?',
                a: 'Após a confirmação do pagamento, você recebe sua carteirinha digital no email e pode acessá-la pelo app.'
              },
              {
                q: 'Os ingressos grátis incluem todos os jogos?',
                a: 'Os ingressos grátis são válidos para jogos do Campeonato Carioca e Copa Rio, sujeitos à disponibilidade.'
              }
            ].map((faq, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SocioTorcedorPage;