import React from 'react';
import { Card, CardContent } from './ui/card';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { socialLinks } from '../data/mockData';

const InstagramFeed = () => {
  // Mock Instagram posts - In production, this would use Instagram Graph API
  const instagramPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1551390415-0de411440ca3",
      caption: "Parceria com Ortobom eleva conforto dos atletas! 💪🟢🔴",
      likes: 1250,
      comments: 45,
      timestamp: "2 horas atrás"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1552066066-2348da5e1f09",
      caption: "Bruno retorna à Portuguesa pronto para fechar o gol! 🧤🔥",
      likes: 2100,
      comments: 89,
      timestamp: "5 horas atrás"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55",
      caption: "Guilherme Santos renova até o fim da Série D! 🤩👊",
      likes: 1580,
      comments: 62,
      timestamp: "1 dia atrás"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1518604666860-9ed391f76460",
      caption: "Treino forte para o próximo desafio! #VamosLusa",
      likes: 980,
      comments: 34,
      timestamp: "1 dia atrás"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Instagram className="h-8 w-8 text-pink-600 mr-3" />
            <span className="text-pink-600 font-bold text-sm tracking-wider uppercase">Redes Sociais</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Siga a <span className="bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">Lusa</span> no Instagram
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-6">
            Fique por dentro de todas as novidades, bastidores e momentos especiais
          </p>
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-pink-600 hover:text-pink-700 font-semibold transition-colors duration-300"
          >
            @portuguesarioofc
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {instagramPosts.map((post) => (
            <Card
              key={post.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              onClick={() => window.open(socialLinks.instagram, '_blank')}
            >
              {/* Post Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={post.image}
                  alt="Post do Instagram"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Instagram Icon Overlay */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                    <Instagram className="h-5 w-5 text-pink-600" />
                  </div>
                </div>

                {/* Hover Stats */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center space-x-6 text-white">
                    <div className="flex items-center">
                      <Heart className="h-6 w-6 fill-white mr-2" />
                      <span className="font-bold">{post.likes.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center">
                      <MessageCircle className="h-6 w-6 fill-white mr-2" />
                      <span className="font-bold">{post.comments}</span>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-4">
                <p className="text-sm text-gray-700 line-clamp-2 mb-2">
                  {post.caption}
                </p>
                <p className="text-xs text-gray-500">{post.timestamp}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Follow CTA */}
        <div className="text-center mt-12">
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Instagram className="h-5 w-5 mr-2" />
            Seguir no Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;