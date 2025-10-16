import React from 'react';
import { Link } from 'react-router-dom';

const RoleSelection = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-dark text-white flex items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">Welcome</h1>
          <p className="text-base sm:text-lg lg:text-xl text-secondary max-w-2xl mx-auto px-2">
            Select your role to continue
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto mb-8 sm:mb-12">
          {/* School Role */}
          <Link to="/login?role=school" className="group">
            <div className="bg-white text-dark rounded-2xl p-6 sm:p-8 hover:scale-105 transform transition-all duration-300 hover:shadow-2xl">
              <div className="bg-primary/10 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-primary/20 transition-colors">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-center">School</h2>
              <p className="text-gray-600 text-center mb-4 sm:mb-6 text-sm sm:text-base">
                Report facility needs and track progress
              </p>
              <div className="bg-primary/5 rounded-lg p-3 sm:p-4 text-center">
                <span className="text-xs sm:text-sm font-semibold text-primary">Get Started →</span>
              </div>
            </div>
          </Link>

          {/* Government Role */}
          <Link to="/login?role=government" className="group">
            <div className="bg-white text-dark rounded-2xl p-6 sm:p-8 hover:scale-105 transform transition-all duration-300 hover:shadow-2xl">
              <div className="bg-verified/10 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-verified/20 transition-colors">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-verified" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-center">Validator</h2>
              <p className="text-gray-600 text-center mb-4 sm:mb-6 text-sm sm:text-base">
                Verify reports and manage requests
              </p>
              <div className="bg-verified/5 rounded-lg p-3 sm:p-4 text-center">
                <span className="text-xs sm:text-sm font-semibold text-verified">Verify Reports →</span>
              </div>
            </div>
          </Link>

          {/* Public Role */}
          <Link to="/login?role=public" className="group">
            <div className="bg-white text-dark rounded-2xl p-6 sm:p-8 hover:scale-105 transform transition-all duration-300 hover:shadow-2xl">
              <div className="bg-accent/10 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-accent/20 transition-colors">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-center">Donator</h2>
              <p className="text-gray-600 text-center mb-4 sm:mb-6 text-sm sm:text-base">
                Browse verified needs and support schools
              </p>
              <div className="bg-accent/5 rounded-lg p-3 sm:p-4 text-center">
                <span className="text-xs sm:text-sm font-semibold text-accent">Explore Needs →</span>
              </div>
            </div>
          </Link>
        </div>

        <div className="text-center">
          <Link 
            to="/"
            className="text-secondary hover:text-accent transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
      
    </div>
  );
};

export default RoleSelection;