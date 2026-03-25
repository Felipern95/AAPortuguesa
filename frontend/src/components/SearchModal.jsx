import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { Input } from './ui/input';
import { Search, X } from 'lucide-react';
import { useSearch } from '../context/SearchContext';
import { useNavigate } from 'react-router-dom';
import { news, players, shopProducts, events } from '../data/mockData';

const SearchModal = () => {
  const { isSearchOpen, closeSearch, searchQuery, setSearchQuery } = useSearch();
  const [results, setResults] = useState({ news: [], players: [], products: [], events: [] });
  const navigate = useNavigate();

  useEffect(() => {
    if (searchQuery.length > 2) {
      const query = searchQuery.toLowerCase();
      
      const newsResults = news.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.excerpt.toLowerCase().includes(query)
      );

      const playerResults = players.filter(player =>
        player.name.toLowerCase().includes(query) ||
        player.position.toLowerCase().includes(query)
      );

      const productResults = shopProducts.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );

      const eventResults = events.filter(event =>
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query)
      );

      setResults({
        news: newsResults,
        players: playerResults,
        products: productResults,
        events: eventResults
      });
    } else {
      setResults({ news: [], players: [], products: [], events: [] });
    }
  }, [searchQuery]);

  const totalResults = results.news.length + results.players.length + results.products.length + results.events.length;

  const handleResultClick = (type, id) => {
    if (type === 'news') {
      navigate('/noticias');
    } else if (type === 'player') {
      navigate('/time');
    } else if (type === 'product') {
      navigate('/loja');
    } else if (type === 'event') {
      navigate('/');
    }
    closeSearch();
  };

  return (
    <Dialog open={isSearchOpen} onOpenChange={closeSearch}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-hidden p-0">
        <div className="sticky top-0 bg-white border-b p-4 z-10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar notícias, jogadores, produtos..."
              className="pl-10 pr-10 py-6 text-lg border-0 focus:ring-0"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        <div className="overflow-y-auto max-h-[calc(80vh-100px)] p-6">
          {searchQuery.length <= 2 ? (
            <div className="text-center py-12 text-gray-500">
              <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Digite pelo menos 3 caracteres para buscar</p>
            </div>
          ) : totalResults === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>Nenhum resultado encontrado para "{searchQuery}"</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* News Results */}
              {results.news.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-500 uppercase mb-3">
                    Notícias ({results.news.length})
                  </h3>
                  <div className="space-y-2">
                    {results.news.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleResultClick('news', item.id)}
                        className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{item.title}</p>
                          <p className="text-sm text-gray-500 line-clamp-1">{item.excerpt}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Player Results */}
              {results.players.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-500 uppercase mb-3">
                    Jogadores ({results.players.length})
                  </h3>
                  <div className="space-y-2">
                    {results.players.map((player) => (
                      <div
                        key={player.id}
                        onClick={() => handleResultClick('player', player.id)}
                        className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <img src={player.photo} alt={player.name} className="w-16 h-16 object-cover rounded" />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{player.name}</p>
                          <p className="text-sm text-gray-500">{player.position} - #{player.number}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Product Results */}
              {results.products.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-500 uppercase mb-3">
                    Produtos ({results.products.length})
                  </h3>
                  <div className="space-y-2">
                    {results.products.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleResultClick('product', product.id)}
                        className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{product.name}</p>
                          <p className="text-sm text-green-600 font-bold">R$ {product.price.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Event Results */}
              {results.events.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-500 uppercase mb-3">
                    Eventos ({results.events.length})
                  </h3>
                  <div className="space-y-2">
                    {results.events.map((event) => (
                      <div
                        key={event.id}
                        onClick={() => handleResultClick('event', event.id)}
                        className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <img src={event.image} alt={event.title} className="w-16 h-16 object-cover rounded" />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{event.title}</p>
                          <p className="text-sm text-gray-500">{event.location}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchModal;