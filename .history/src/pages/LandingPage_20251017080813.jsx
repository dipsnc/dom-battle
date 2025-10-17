import React from 'react';
import { Link } from 'react-router-dom';
import { howItWorksSteps} from '../data/mockData';

const LandingPage = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-dark to-primary text-white">
      {/* Navigation Bar */}
      <nav className="sticky top-0 left-0 right-0 z-20 bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-2">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-accent">
              MahaVidyalaya
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              
              <Link to="/leaderboard" className="text-gray-400 hover:text-accent transition-colors font-medium">
                🏆 Leaderboard
              </Link>
              <Link to="/select-role" className="bg-accent text-dark px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
                Get Started
              </Link>
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden">
              <Link to="/select-role" className="bg-accent text-dark px-4 py-2 rounded-lg font-semibold text-sm">
                Start
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center overflow-hidden">
  {/* Background Image */}
  <div className="absolute inset-0">
    <img
      src="https://images.unsplash.com/photo-1692269725836-fbd72e98883f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332"
      alt="Hero Background"
      className="w-full h-full object-cover opacity-30"
    />
    
    <div className="absolute inset-0 bg-dark/50"></div>
  </div>

  {/* Main Content */}
  <div className="container mx-auto px-4 sm:px-6 py-8 relative z-10 h-full flex flex-col justify-center text-center">
    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 text-white leading-tight">
      Empowering Schools,<br />
      <span className="text-accent">One Need at a Time</span>
    </h1>
    <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 text-light/70 max-w-3xl mx-auto px-2">
      A transparent bridge between schools in need and those who can help across Maharashtra.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-8 sm:mb-12 px-4">
      <Link 
        to="/explore"
        className="bg-accent text-dark px-6 sm:px-10 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-yellow-400 transition-colors shadow-lg text-center"
      >
        🎯 Start Donating
      </Link>
              <Link 
                to="/select-role"
                className="border-2 border-accent text-accent px-6 sm:px-10 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-accent hover:text-dark transition-colors text-center"
              >
                📝 Request Help
              </Link>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto px-4">
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6">
        <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">22</div>
        <div className="text-secondary text-xs sm:text-sm">Schools Represented</div>
      </div>
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6">
        <div className="text-2xl sm:text-3xl font-bold text-verified mb-2">5</div>
        <div className="text-secondary text-xs sm:text-sm">Facilities Verified</div>
      </div>
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6">
        <div className="text-2xl sm:text-3xl font-bold text-white mb-2">4</div>
        <div className="text-secondary text-xs sm:text-sm">Needs Fulfilled</div>
      </div>
    </div>
  </div>
</header>


      {/* Mission Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white text-gray-800">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 text-primary">Our Mission</h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-2">
              Across Maharashtra, many rural schools struggle with basic infrastructure — from 
              broken fans to leaking roofs. Our mission is to bridge this gap through verified, 
              transparent reporting and community-driven support.
            </p>
          </div>

          <div className="bg-primary/10 rounded-2xl p-8 mb-16 border border-primary/20">
            <p className="text-2xl font-bold text-primary text-center">
              We connect verified school needs to donors and government agencies transparently.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 w-full">
            <div className="text-center border-gray-300 shadow rounded-md p-4 sm:p-6 lg:p-8 bg-white">
              <div className="bg-accent/20 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-lg sm:text-2xl">📋</span>
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-2">Transparent Reporting</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Every school need is documented, verified, and tracked publicly.</p>
            </div>

            <div className="text-center border-gray-300 shadow rounded-md p-4 sm:p-6 lg:p-8 bg-white">
              <div className="bg-verified/20 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-lg sm:text-2xl">✅</span>
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-2">Government Verified</h3>
              <p className="text-gray-600 text-xs sm:text-sm">All requests verified by officials before public visibility.</p>
            </div>

            <div className="text-center border-gray-300 shadow rounded-md p-4 sm:p-6 lg:p-8 bg-white">
              <div className="bg-primary/20 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-lg sm:text-2xl">👥</span>
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-2">Community Driven</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Connect donors directly with schools in need.</p>
            </div>

            <div className="text-center border-gray-300 shadow rounded-md p-4 sm:p-6 lg:p-8 bg-white">
              <div className="bg-secondary/20 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-lg sm:text-2xl">📊</span>
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-2">Real Impact</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Track progress from request to fulfillment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-8 sm:py-12 lg:py-16 bg-primary/50 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 text-accent">How It Works</h2>
            <p className="text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed px-2">
              A simple three-step process to connect schools with support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-6">
            {howItWorksSteps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="bg-white/10 rounded-2xl p-4 sm:p-6 lg:p-8">
                  <div className="text-4xl sm:text-5xl lg:text-6xl mb-4">{step.icon}</div>
                  <div className="bg-accent text-dark w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold text-lg sm:text-xl">{step.step}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{step.title}</h3>
                  <p className="text-sm sm:text-base">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-light">
  <div className="container mx-auto px-4 sm:px-6">
    {/* Section Header */}
    <div className="text-center mb-8 sm:mb-12 lg:mb-16">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-4 text-dark">Stories from Schools</h2>
      <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto px-2">
        Hear directly from students and teachers about their daily challenges and triumphs.
      </p>
    </div>

    {/* Stories Grid - Better Layout */}
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        
        {/* Story Card 1 */}
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
              <span className="text-primary font-bold text-lg">A</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-dark">Arjun, 12</h3>
              <p className="text-gray-600 text-sm">Government Primary School Thane West</p>
            </div>
          </div>
          <div className="bg-white/50 rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed italic">"Our classroom ceiling fans haven't worked for months. During summer, it gets so hot that we can barely concentrate on our lessons. We still come to school because we love learning, but it's really difficult."</p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="bg-pending/20 text-pending px-3 py-1 rounded-full text-xs font-semibold">URGENT: Ceiling Fans</span>
            <div className="text-xs text-gray-500">❤️ 24 supporters</div>
          </div>
        </div>

        {/* Story Card 2 */}
        <div className="bg-gradient-to-br from-verified/5 to-verified/10 border border-verified/20 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-verified/20 rounded-full flex items-center justify-center mr-4">
              <span className="text-verified font-bold text-lg">P</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-dark">Priya, 11</h3>
              <p className="text-gray-600 text-sm">Zilla Parishad School Kalyan</p>
            </div>
          </div>
          <div className="bg-white/50 rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed italic">"We have to share desks between three students because many are broken. My back hurts from sitting in uncomfortable positions, but I don't want to miss any lessons. New desks would help us focus better."</p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="bg-verified/20 text-verified px-3 py-1 rounded-full text-xs font-semibold">FUNDED: New Desks</span>
            <div className="text-xs text-gray-500">✓ Goal achieved!</div>
          </div>
        </div>

        {/* Story Card 3 */}
        <div className="bg-gradient-to-br from-review/5 to-review/10 border border-review/20 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-review/20 rounded-full flex items-center justify-center mr-4">
              <span className="text-review font-bold text-lg">K</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-dark">Karan, 13</h3>
              <p className="text-gray-600 text-sm">Government Secondary School Dombivli</p>
            </div>
          </div>
          <div className="bg-white/50 rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed italic">"Our science lab has only three working microscopes for 40 students. I dream of becoming a doctor one day, so science is very important to me. Better equipment would help all of us learn more effectively."</p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="bg-review/20 text-review px-3 py-1 rounded-full text-xs font-semibold">IN PROGRESS: Lab Equipment</span>
            <div className="text-xs text-gray-500">📊 65% funded</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="bg-dark text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Maharashtra Schools</h3>
              <p className="text-secondary text-sm">
                Empowering schools through transparent facility tracking.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><Link to="/explore" className="hover:text-accent">About</Link></li>
                <li><Link to="/explore" className="hover:text-accent">Docs</Link></li>
                <li><Link to="/explore" className="hover:text-accent">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">For Users</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><Link to="/school" className="hover:text-accent">Login</Link></li>
                <li><Link to="/explore" className="hover:text-accent">Browse Needs</Link></li>
                <li><Link to="/explore" className="hover:text-accent">Help Center</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Connect</h4>
              <div className="flex space-x-3">
                <span className="text-secondary">🌐</span>
                <span className="text-secondary">💼</span>
                <span className="text-secondary">📧</span>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-secondary">
            <p>© 2025 Maharashtra Schools Facility Tracker. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;