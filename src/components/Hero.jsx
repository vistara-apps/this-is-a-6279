import React from 'react';
import { Play, Plus, Info } from 'lucide-react';

const Hero = ({ content }) => {
  return (
    <div className="relative h-[400px] sm:h-[500px] md:h-[600px] flex items-end">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${content.backdrop})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-4 pb-8 w-full">
        <div className="max-w-lg">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            {content.title}
          </h1>
          
          <div className="flex items-center space-x-3 mb-4 text-sm text-gray-300">
            <span className="bg-gray-700 px-2 py-1 rounded text-xs">{content.rating}</span>
            <span>{content.year}</span>
            <span>{content.duration}</span>
          </div>

          <p className="text-gray-300 text-sm sm:text-base mb-6 line-clamp-3">
            {content.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex items-center justify-center space-x-2 bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              <Play className="w-5 h-5 fill-current" />
              <span>Play</span>
            </button>
            
            <div className="flex gap-3">
              <button className="flex items-center justify-center space-x-2 bg-gray-700/80 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600/80 transition-colors">
                <Plus className="w-5 h-5" />
                <span>My List</span>
              </button>
              
              <button className="flex items-center justify-center space-x-2 bg-gray-700/80 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600/80 transition-colors">
                <Info className="w-5 h-5" />
                <span>Info</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;