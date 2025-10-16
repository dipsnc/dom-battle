import React from 'react';
import { Link } from 'react-router-dom';
import { leaderboardData } from '../data/mockData';

const Leaderboard = () => {
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getRankColorClass = (rank) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2: return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3: return 'bg-gradient-to-r from-amber-600 to-amber-800';
      default: return 'bg-gradient-to-r from-blue-500 to-blue-600';
    }
  };

  return (
    <div className="min-h-screen bg-light">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-primary">
            MahaVidyalaya
          </Link>
          <div className="flex items-center space-x-6">
            <Link to="/explore" className="text-gray-700 hover:text-primary transition-colors">
              Explore
            </Link>
            <Link to="/" className="text-gray-700 hover:text-primary transition-colors">
              Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            🏆 Top Contributors Leaderboard
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-blue-100 mb-6 sm:mb-8 px-2">
            Celebrating the amazing people making a difference in Maharashtra's education
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-2xl sm:text-3xl font-bold">₹{leaderboardData.reduce((sum, user) => sum + user.totalAmount, 0).toLocaleString()}</div>
              <div className="text-blue-200 text-sm sm:text-base">Total Contributed</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-2xl sm:text-3xl font-bold">{leaderboardData.reduce((sum, user) => sum + user.contributions, 0)}</div>
              <div className="text-blue-200 text-sm sm:text-base">Projects Funded</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-2xl sm:text-3xl font-bold">{leaderboardData.length}</div>
              <div className="text-blue-200 text-sm sm:text-base">Active Contributors</div>
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="space-y-3 sm:space-y-4">
          {leaderboardData.map((contributor) => (
            <div 
              key={contributor.rank} 
              className={`bg-white rounded-xl shadow-lg p-4 sm:p-6 transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                contributor.rank <= 3 ? 'ring-2 ring-yellow-300' : ''
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  {/* Rank Badge */}
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full ${getRankColorClass(contributor.rank)} flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-lg flex-shrink-0`}>
                    {contributor.rank <= 3 ? getRankIcon(contributor.rank) : contributor.rank}
                  </div>

                  {/* Profile Icon */}
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-primary to-primary/70 border-2 sm:border-4 border-white shadow-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg sm:text-2xl">
                      {contributor.name.charAt(0)}
                    </span>
                  </div>

                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-dark flex items-center gap-2 truncate">
                      <span className="truncate">{contributor.name}</span>
                      {contributor.rank === 1 && <span className="text-xl sm:text-2xl flex-shrink-0">👑</span>}
                    </h3>
                    <p className="text-gray-600 mb-1 text-sm sm:text-base">📍 {contributor.location}</p>
                    <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2 line-clamp-1">
                      💝 {contributor.recentContribution}
                    </p>
                    <p className="text-xs text-gray-400">
                      Joined {contributor.joinedDate}
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="sm:text-right">
                  <div className="text-xl sm:text-2xl font-bold text-primary">
                    ₹{contributor.totalAmount.toLocaleString()}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600 mb-2">Total Contributed</div>
                  <div className="flex items-center sm:justify-end space-x-3 sm:space-x-4">
                    <div className="text-center">
                      <div className="text-base sm:text-lg font-semibold text-verified">{contributor.contributions}</div>
                      <div className="text-xs text-gray-500">Projects</div>
                    </div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-lg sm:text-2xl">🎯</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Contribution Progress</span>
                  <span>{Math.round((contributor.totalAmount / 300000) * 100)}% to next milestone</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary to-blue-500 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min((contributor.totalAmount / 300000) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 bg-white rounded-xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-dark mb-4">Want to Join Our Top Contributors?</h2>
          <p className="text-gray-600 mb-6">
            Start making a difference today by supporting schools in need across Maharashtra
          </p>
          <Link 
            to="/explore"
            className="inline-flex items-center px-8 py-3 bg-accent text-dark font-semibold rounded-lg hover:bg-yellow-400 transition-colors"
          >
            <span className="mr-2">🚀</span>
            Start Contributing Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;