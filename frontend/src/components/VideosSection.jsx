import React from 'react';
import { Card, CardContent } from './ui/card';
import { Play, TrendingUp, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { videos } from '../data/mockData';

const VideosSection = () => {
  const openYouTubeVideo = (youtubeId) => {
    window.open(`https://www.youtube.com/watch?v=${youtubeId}`, '_blank');
  };

  return (
    <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)`
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-green-400 font-bold text-sm tracking-wider uppercase">Mídia</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">
            Portuguesa-RJ <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">TV</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Reviva os melhores momentos da nossa história centenária
          </p>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {videos.map((video, index) => (
            <Card
              key={video.id}
              onClick={() => openYouTubeVideo(video.youtubeId)}
              className="group relative overflow-hidden border-0 bg-gray-800 hover:bg-gray-750 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-gradient-to-r from-green-600 to-red-600 rounded-full p-6 transform group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                    <Play className="h-8 w-8 text-white fill-white" />
                  </div>
                </div>

                {/* Views Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
                    <TrendingUp className="h-3 w-3" />
                    <span>{video.views} visualizações</span>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300 line-clamp-2">
                  {video.title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Assistir no YouTube</span>
                  <ChevronRight className="h-5 w-5 text-green-400 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* YouTube Channel Button */}
        <div className="text-center">
          <Button
            onClick={() => window.open('https://www.youtube.com/channel/UCtqxieS6fG6_5Ld-boH0nlA', '_blank')}
            size="lg"
            className="bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white font-bold px-8 py-6 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Ver Canal Completo
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VideosSection;
