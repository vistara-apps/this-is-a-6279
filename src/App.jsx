import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import BottomNavigation from './components/BottomNavigation';
import { featuredContent, movieCategories } from './data/movies';

function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter movies based on search query
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return movieCategories;

    return movieCategories.map(category => ({
      ...category,
      movies: category.movies.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(category => category.movies.length > 0);
  }, [searchQuery]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      setActiveTab('Search');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Home':
        return (
          <div>
            {!searchQuery && <Hero content={featuredContent} />}
            <div className="pb-20 sm:pb-8">
              {filteredCategories.map((category, index) => (
                <MovieRow
                  key={category.id}
                  title={category.title}
                  movies={category.movies}
                  isLarge={index === 0}
                />
              ))}
            </div>
          </div>
        );

      case 'Movies':
        return (
          <div className="pb-20 sm:pb-8">
            {filteredCategories.filter(cat => 
              cat.title.includes('Action') || cat.title.includes('Sci-Fi') || cat.title.includes('Trending')
            ).map((category) => (
              <MovieRow
                key={category.id}
                title={category.title}
                movies={category.movies}
                isLarge={true}
              />
            ))}
          </div>
        );

      case 'TV Shows':
        return (
          <div className="pb-20 sm:pb-8 p-4">
            <h2 className="text-2xl font-bold text-white mb-6">TV Shows</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {movieCategories[0].movies.map((show) => (
                <div key={show.id} className="bg-gray-800 rounded-lg overflow-hidden">
                  <img src={show.image} alt={show.title} className="w-full h-48 object-cover" />
                  <div className="p-3">
                    <h3 className="text-white font-medium text-sm truncate">{show.title}</h3>
                    <p className="text-gray-400 text-xs">{show.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'My List':
        return (
          <div className="pb-20 sm:pb-8 p-4">
            <h2 className="text-2xl font-bold text-white mb-6">My List</h2>
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg mb-4">Your list is empty</p>
              <p className="text-gray-500 text-sm">Add movies and shows to your list to watch later</p>
            </div>
          </div>
        );

      case 'Search':
        return (
          <div className="pb-20 sm:pb-8">
            {searchQuery ? (
              <div>
                <div className="p-4">
                  <h2 className="text-xl font-semibold text-white mb-4">
                    Search results for "{searchQuery}"
                  </h2>
                </div>
                {filteredCategories.map((category) => (
                  <MovieRow
                    key={category.id}
                    title={category.title}
                    movies={category.movies}
                  />
                ))}
                {filteredCategories.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-400 text-lg">No results found</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4">
                <h2 className="text-2xl font-bold text-white mb-6">Search</h2>
                <div className="text-center py-12">
                  <p className="text-gray-400 text-lg">Search for movies and TV shows</p>
                </div>
              </div>
            )}
          </div>
        );

      case 'Downloads':
        return (
          <div className="pb-20 sm:pb-8 p-4">
            <h2 className="text-2xl font-bold text-white mb-6">Downloads</h2>
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg mb-4">No downloads yet</p>
              <p className="text-gray-500 text-sm">Movies and shows you download will appear here</p>
            </div>
          </div>
        );

      case 'Profile':
        return (
          <div className="pb-20 sm:pb-8 p-4">
            <h2 className="text-2xl font-bold text-white mb-6">Profile</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-gray-800 rounded-lg">
                <div className="w-16 h-16 bg-gradient-purple rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-bold">U</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold">User Profile</h3>
                  <p className="text-gray-400 text-sm">Manage your account</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <button className="w-full text-left p-4 text-white hover:bg-gray-800 rounded-lg transition-colors">
                  Account Settings
                </button>
                <button className="w-full text-left p-4 text-white hover:bg-gray-800 rounded-lg transition-colors">
                  Download Settings
                </button>
                <button className="w-full text-left p-4 text-white hover:bg-gray-800 rounded-lg transition-colors">
                  Help & Support
                </button>
                <button className="w-full text-left p-4 text-white hover:bg-gray-800 rounded-lg transition-colors">
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      <Header 
        onSearch={handleSearch}
        searchQuery={searchQuery}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      
      <main className="relative">
        {renderContent()}
      </main>

      <BottomNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;