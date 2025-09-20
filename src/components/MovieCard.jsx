import React, { useState } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';

const MovieCard = ({ movie, isLarge = false }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative group cursor-pointer transition-transform duration-300 hover:scale-105 ${
        isLarge ? 'min-w-[200px] sm:min-w-[250px]' : 'min-w-[150px] sm:min-w-[180px]'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Movie Poster */}
      <div className={`relative overflow-hidden rounded-lg ${
        isLarge ? 'aspect-[2/3] h-[300px] sm:h-[375px]' : 'aspect-[2/3] h-[225px] sm:h-[270px]'
      }`}>
        <img 
          src={movie.image} 
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
        
        {/* Hover Actions */}
        <div className={`absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
          <button className="bg-white/90 text-black p-2 rounded-full hover:bg-white transition-colors">
            <Play className="w-5 h-5 fill-current" />
          </button>
        </div>
        
        {/* Rating Badge */}
        <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {movie.rating}
        </div>
      </div>

      {/* Movie Info */}
      <div className="mt-2">
        <h3 className="text-white font-medium text-sm sm:text-base truncate">{movie.title}</h3>
        <p className="text-gray-400 text-xs sm:text-sm">{movie.year}</p>
      </div>

      {/* Expanded Info on Hover */}
      {isHovered && (
        <div className="absolute top-full left-0 right-0 bg-gray-900 border border-gray-700 rounded-lg p-3 mt-1 shadow-lg z-50 hidden sm:block">
          <div className="flex items-center justify-between mb-2">
            <div className="flex space-x-2">
              <button className="bg-white text-black p-1.5 rounded-full hover:bg-gray-200 transition-colors">
                <Play className="w-3 h-3 fill-current" />
              </button>
              <button className="border border-gray-500 text-white p-1.5 rounded-full hover:border-white transition-colors">
                <Plus className="w-3 h-3" />
              </button>
              <button className="border border-gray-500 text-white p-1.5 rounded-full hover:border-white transition-colors">
                <ThumbsUp className="w-3 h-3" />
              </button>
            </div>
            <button className="border border-gray-500 text-white p-1.5 rounded-full hover:border-white transition-colors">
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-gray-300">
            <span className="text-green-500 font-semibold">98% Match</span>
            <span className="border border-gray-500 px-1">{movie.rating}</span>
            <span>{movie.year}</span>
          </div>
          
          <div className="mt-2 text-xs text-gray-400">
            Action • Thriller • Sci-Fi
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;