import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Users, Trophy, TrendingUp, ChevronRight, User } from 'lucide-react';
import { Button } from './ui/button';
import { players } from '../data/mockData';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

const PlayersSection = () => {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-bold text-sm tracking-wider uppercase">Elenco</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2 mb-4">
            Nossos <span className="bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">Guerreiros</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Conheça os atletas que vestem as cores rubro-verdes com orgulho
          </p>
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {players.map((player, index) => (
            <Card
              key={player.id}
              onClick={() => setSelectedPlayer(player)}
              className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Player Image */}
              <div className="relative h-80 overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800">
                <img
                  src={player.photo}
                  alt={player.name}
                  className="w-full h-full object-cover opacity-90 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                
                {/* Jersey Number */}
                <div className="absolute top-4 right-4">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl w-16 h-16 flex items-center justify-center">
                    <span className="text-3xl font-black text-white">{player.number}</span>
                  </div>
                </div>

                {/* Stats Overlay */}
                <div className="absolute top-4 left-4 space-y-2">
                  <div className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
                    <Trophy className="h-3 w-3" />
                    <span>{player.games} Jogos</span>
                  </div>
                  <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
                    <TrendingUp className="h-3 w-3" />
                    <span>{player.goals} Gols</span>
                  </div>
                </div>

                {/* Player Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-green-400 text-sm font-bold mb-1">{player.position}</div>
                  <h3 className="text-2xl font-black text-white mb-2">{player.name}</h3>
                  <div className="flex items-center text-gray-300 text-sm">
                    <User className="h-4 w-4 mr-2" />
                    <span>{player.nationality}</span>
                  </div>
                </div>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-green-500 transition-all duration-500 rounded-lg pointer-events-none"></div>
            </Card>
          ))}
        </div>

        {/* View Full Squad Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-2 border-gray-300 hover:border-green-600 hover:text-green-600 font-semibold px-8 rounded-full transition-all duration-300">
            Ver Elenco Completo
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Player Details Dialog */}
      {selectedPlayer && (
        <Dialog open={!!selectedPlayer} onOpenChange={() => setSelectedPlayer(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">{selectedPlayer.name}</DialogTitle>
            </DialogHeader>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <img
                  src={selectedPlayer.photo}
                  alt={selectedPlayer.name}
                  className="w-full h-80 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <span className="text-sm text-gray-500">Posição</span>
                  <p className="font-bold text-lg">{selectedPlayer.position}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Número</span>
                  <p className="font-bold text-lg">{selectedPlayer.number}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Nascimento</span>
                  <p className="font-bold text-lg">{selectedPlayer.birthDate}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Altura</span>
                  <p className="font-bold text-lg">{selectedPlayer.height}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Clube Anterior</span>
                  <p className="font-bold text-lg">{selectedPlayer.previousClub}</p>
                </div>
                <div className="flex space-x-4 pt-4">
                  <div className="bg-green-50 rounded-lg p-4 flex-1 text-center">
                    <div className="text-3xl font-black text-green-600">{selectedPlayer.games}</div>
                    <div className="text-sm text-gray-600">Jogos</div>
                  </div>
                  <div className="bg-red-50 rounded-lg p-4 flex-1 text-center">
                    <div className="text-3xl font-black text-red-600">{selectedPlayer.goals}</div>
                    <div className="text-sm text-gray-600">Gols</div>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
};

export default PlayersSection;
