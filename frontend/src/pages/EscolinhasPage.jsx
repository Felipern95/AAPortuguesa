import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { GraduationCap } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const EscolinhasPage = () => {
  const programs = [
    { title: 'Futebol (6-12 anos)', price: 'R$ 120/mês', schedule: 'Ter e Qui 16h-17h30' },
    { title: 'Natação Infantil', price: 'R$ 100/mês', schedule: 'Seg, Qua, Sex 15h-16h' },
    { title: 'Hidroginástica', price: 'R$ 80/mês', schedule: 'Ter e Qui 9h-10h' },
    { title: 'Futsal (8-14 anos)', price: 'R$ 100/mês', schedule: 'Seg e Qua 17h-18h30' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <GraduationCap className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Escolinhas Esportivas</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Desenvolvimento técnico e valores esportivos para crianças e adolescentes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {programs.map((program, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                  <p className="text-green-600 font-bold text-lg mb-2">{program.price}</p>
                  <p className="text-gray-600 mb-4">{program.schedule}</p>
                  <Button className="w-full bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700">
                    Matricular
                  </Button>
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

export default EscolinhasPage;
