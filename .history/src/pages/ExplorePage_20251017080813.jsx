import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { districts, facilityTypes } from '../data/mockData';

const ExplorePage = () => {
  const navigate = useNavigate();
  const { reports, updateReportProgress, selectedDistrict, selectedFacility, setFilters, user, setUser } = useAppContext();
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showThankYouModal, setShowThankYouModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [donationAmount, setDonationAmount] = useState('');
  const [lastDonation, setLastDonation] = useState(null);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Filter reports to show only verified ones
  const verifiedReports = reports.filter(r => r.status === 'Verified' || r.status === 'Fulfilled');
  
  // Apply filters
  const filteredReports = verifiedReports.filter(report => {
    const matchesDistrict = selectedDistrict === 'All Districts' || report.district === selectedDistrict;
    const matchesFacility = selectedFacility === 'All Facilities' || report.facility === selectedFacility;
    return matchesDistrict && matchesFacility;
  });

  // Sort by urgency and progress
  const sortedReports = [...filteredReports].sort((a, b) => {
    const urgencyOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
    const urgencyDiff = urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
    if (urgencyDiff !== 0) return urgencyDiff;
    return a.progress - b.progress; // Less fulfilled first
  });

  const urgentNeeds = sortedReports.filter(r => r.urgency === 'High' && r.progress < 1).slice(0, 3);

  const handleSupport = (report) => {
    if (!user) {
      setSelectedReport(report);
      setShowLoginPrompt(true);
      return;
    }
    
    // Check if user is logged in as a donator (public role)
    if (user.role !== 'public') {
      setSelectedReport(report);
      setShowLoginPrompt(true);
      return;
    }
    
    setSelectedReport(report);
    setShowSupportModal(true);
  };

  const handleDonation = (e) => {
    e.preventDefault();
    if (selectedReport && donationAmount) {
      const amount = parseFloat(donationAmount);
      const progressIncrease = amount / selectedReport.estimatedCost;
      updateReportProgress(selectedReport.id, progressIncrease);
      
      // Store donation details for thank you modal
      setLastDonation({
        amount: amount,
        report: selectedReport,
        donorName: user?.name || 'Anonymous Donor'
      });
      
      // Close support modal and show thank you
      setShowSupportModal(false);
      setDonationAmount('');
      setSelectedReport(null);
      setShowThankYouModal(true);
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 1) return 'bg-verified';
    if (progress >= 0.7) return 'bg-accent';
    if (progress >= 0.3) return 'bg-review';
    return 'bg-pending';
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'High': return 'bg-pending text-white';
      case 'Medium': return 'bg-review text-white';
      case 'Low': return 'bg-gray-500 text-white';
      default: return 'bg-gray-400 text-white';
    }
  };

  const handleLogout = () => {
    setUser(null);
    setShowProfileDropdown(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-light">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link to="/" className="text-xl sm:text-2xl font-bold text-primary mr-4 sm:mr-8">
                MahaVidyalaya
              </Link>
              <nav className="hidden md:flex space-x-4 lg:space-x-6">
                <Link to="/explore" className="text-gray-700 hover:text-primary text-sm lg:text-base">Explore Needs</Link>
                <Link to="/leaderboard" className="text-gray-700 hover:text-primary text-sm lg:text-base">🏆 Leaderboard</Link>
                <Link to="/select-role" className="text-gray-700 hover:text-primary text-sm lg:text-base">Get Involved</Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              {user && user.role === 'public' ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors"
                  >
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold text-sm">
                      {user.name?.charAt(0) || 'D'}
                    </div>
                    <span className="hidden sm:block">{user.name || 'Donator'}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {showProfileDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="font-semibold text-gray-800">{user.name || 'Donator'}</p>
                        <p className="text-sm text-gray-600">{user.role === 'public' ? 'Donator' : user.role}</p>
                      </div>
                      <button
                        onClick={() => {
                          setShowProfileDropdown(false);
                          alert('Donation history feature coming soon!');
                        }}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 flex items-center"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        Past Donations
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 flex items-center"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    to="/select-role"
                    className="hidden sm:block bg-primary text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm lg:text-base"
                  >
                    Join Platform
                  </Link>
                  <Link to="/" className="text-gray-600 hover:text-primary">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary to-primary/80 text-white py-12 sm:py-16 lg:py-24 overflow-hidden">
  {/* Background image + overlay */}
  <div className="absolute inset-0">
    <img
      src="https://images.unsplash.com/photo-1692269725836-fbd72e98883f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332"
      alt="Background"
      className="w-full h-full object-cover opacity-30"
    />
    <div className="absolute inset-0 bg-primary/60"></div> {/* Overlay for tint */}
  </div>

  {/* Foreground content */}
  <div className="relative container mx-auto px-4 sm:px-6 text-center">
    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
      Transform Schools, Transform Lives
    </h1>
    <p className="text-base sm:text-lg lg:text-xl text-blue-100 mb-6 sm:mb-8 max-w-3xl mx-auto px-2">
      Your support creates lasting change in Maharashtra's education landscape.
    </p>

    <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs sm:text-sm mb-4 sm:mb-6 px-2">
      <div className="bg-primary/60 px-2 sm:px-4 py-1 sm:py-2 rounded-full shadow-sm backdrop-blur-sm">
        <span className="font-semibold text-verified">✓</span> Government Verified
      </div>
      <div className="bg-primary/60 px-2 sm:px-4 py-1 sm:py-2 rounded-full shadow-sm backdrop-blur-sm">
        <span className="font-semibold text-accent">📊</span> Real-time Progress
      </div>
      <div className="bg-primary/60 px-2 sm:px-4 py-1 sm:py-2 rounded-full shadow-sm backdrop-blur-sm">
        <span className="font-semibold text-review">🎯</span> Direct Impact
      </div>
    </div>

    <Link
      to="#browse"
      className="inline-flex items-center bg-accent text-dark px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors shadow-lg"
    >
      <span className="mr-2">🔍</span>
      Browse Verified Needs
    </Link>
  </div>
</section>


      <div id="browse" className="container mx-auto px-4 sm:px-6 py-8">
        {/* Page Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4 leading-tight">
            Support Schools Across Maharashtra
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-2">
            Browse verified school needs and make a direct impact on education. Every contribution helps build better learning environments.
          </p>
        </div>

        {/* Urgent Needs Section */}
        {urgentNeeds.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-dark">🚨 Urgent Needs</h2>
              <span className="text-sm text-gray-600">High priority items need immediate attention</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {urgentNeeds.map((report) => (
                <div key={report.id} className="bg-gradient-to-br from-pending/10 to-pending/5 border-2 border-pending/20 rounded-xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-pending text-white px-3 py-1 rounded-full text-sm font-semibold">
                      URGENT
                    </span>
                    <span className="text-sm text-gray-600">{report.district}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-dark mb-2">{report.facility}</h3>
                  <p className="text-gray-600 mb-2 font-medium">{report.school}</p>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{report.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-medium">Progress</span>
                      <span className="font-semibold">{Math.round(report.progress * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(report.progress)}`}
                        style={{ width: `${report.progress * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      <strong>₹{report.estimatedCost?.toLocaleString()}</strong> needed
                    </div>
                    <button
                      onClick={() => handleSupport(report)}
                      className="bg-pending text-white px-4 py-2 rounded-lg font-semibold hover:bg-pending/90 transition-colors"
                    >
                      Support Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-xl font-bold text-dark">Browse All Verified Needs</h2>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <select
                value={selectedDistrict}
                onChange={(e) => setFilters({ district: e.target.value })}
                className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm sm:text-base"
              >
                {districts.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
              
              <select
                value={selectedFacility}
                onChange={(e) => setFilters({ facility: e.target.value })}
                className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm sm:text-base"
              >
                {facilityTypes.map(facility => (
                  <option key={facility} value={facility}>{facility}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            Showing {sortedReports.length} verified school needs
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {sortedReports.map((report) => (
            <div key={report.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              {/* Card Header */}
              <div className="p-4 sm:p-6 pb-3 sm:pb-4">
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getUrgencyColor(report.urgency)}`}>
                    {report.urgency} Priority
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500">{report.district}</span>
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-dark mb-2 line-clamp-2">{report.facility}</h3>
                <p className="text-primary font-medium mb-2 text-sm sm:text-base line-clamp-1">{report.school}</p>
                <p className="text-gray-600 text-xs sm:text-sm mb-4 line-clamp-2 sm:line-clamp-3">{report.description}</p>
              </div>
              
              {/* Progress Section */}
              <div className="px-4 sm:px-6 pb-3 sm:pb-4">
                <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                  <span className="font-medium text-gray-700">Funding Progress</span>
                  <span className="font-semibold text-dark">{Math.round(report.progress * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(report.progress)}`}
                    style={{ width: `${report.progress * 100}%` }}
                  ></div>
                </div>
                
                <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600 mb-4">
                  <span>Qty: {report.quantity}</span>
                  <span>₹{report.estimatedCost?.toLocaleString()} needed</span>
                </div>
              </div>
              
              {/* Actions */}
              <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                {report.progress >= 1 ? (
                  <div className="flex items-center justify-center py-2 sm:py-3 bg-verified/10 rounded-lg">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-verified mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-semibold text-verified text-sm sm:text-base">Fully Funded!</span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleSupport(report)}
                    className="w-full bg-primary text-white py-2 sm:py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center text-sm sm:text-base"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    Support This Need
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {sortedReports.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-dark mb-2">No verified needs found</h3>
            <p className="text-gray-600">Try adjusting your filters or check back later for new submissions.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary to-dark rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Get More Involved?</h2>
          <p className="text-lg text-secondary mb-6">
            Join as a validator.
          </p>
          <Link
              to="/select-role"
              className="bg-accent text-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Started
            </Link>
        </div>
      </div>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md text-center">
            <div className="mb-6">
              <div className="text-6xl mb-4">🔐</div>
              <h2 className="text-2xl font-bold text-dark mb-2">Donator Access Required</h2>
              <p className="text-gray-600">
                {!user ? 'You need to sign in as a donator to support schools and make donations.' : 'Only donators can make donations. Please sign in with a donator account.'}
              </p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setShowLoginPrompt(false)}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <Link
                to="/login?role=public"
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Support Modal */}
      {showSupportModal && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-dark">Support This Need</h2>
              <button
                onClick={() => setShowSupportModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mb-6">
              <h3 className="font-bold text-lg mb-2">{selectedReport.facility}</h3>
              <p className="text-gray-600 mb-2">{selectedReport.school} • {selectedReport.district}</p>
              <p className="text-sm text-gray-600 mb-4">{selectedReport.description}</p>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Current Progress</span>
                  <span className="font-semibold">{Math.round(selectedReport.progress * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(selectedReport.progress)}`}
                    style={{ width: `${selectedReport.progress * 100}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-600">
                  ₹{Math.round((selectedReport.estimatedCost * selectedReport.progress))?.toLocaleString()} of ₹{selectedReport.estimatedCost?.toLocaleString()} raised
                </div>
              </div>
            </div>

            <form onSubmit={handleDonation} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Support Amount (₹)
                </label>
                <input
                  type="number"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter amount"
                  required
                  min="1"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[500, 1000, 2500].map(amount => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setDonationAmount(amount.toString())}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                  >
                    ₹{amount}
                  </button>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowSupportModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Support Now
                </button>
              </div>
            </form>

            <div className="mt-4 text-xs text-gray-500 text-center">
              * This is a demo. In a real application, this would integrate with a payment processor.
            </div>
          </div>
        </div>
      )}

      {/* Thank You Modal */}
      {showThankYouModal && lastDonation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg text-center">
            <div className="mb-6">
              <div className="text-6xl mb-4">🙏</div>
              <h2 className="text-3xl font-bold text-primary mb-4">Thank You!</h2>
              <p className="text-lg text-gray-700 mb-6">
                Your generous donation makes a real difference in the lives of students.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6 mb-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-left">
                  <p className="text-gray-600 mb-1">Donation Amount</p>
                  <p className="font-bold text-xl text-primary">₹{lastDonation.amount?.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600 mb-1">Donor</p>
                  <p className="font-semibold text-dark">{lastDonation.donorName}</p>
                </div>
              </div>
              
              <div className="border-t border-gray-200 mt-4 pt-4">
                <p className="text-gray-600 mb-2">Supporting</p>
                <p className="font-bold text-dark">{lastDonation.report?.facility}</p>
                <p className="text-primary text-sm">{lastDonation.report?.school} • {lastDonation.report?.district}</p>
              </div>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-verified" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Verified Impact</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Direct Transfer</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span>Transparent Progress</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowThankYouModal(false);
                  setLastDonation(null);
                }}
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Continue Exploring
              </button>
              <Link
                to="/leaderboard"
                onClick={() => {
                  setShowThankYouModal(false);
                  setLastDonation(null);
                }}
                className="flex-1 px-6 py-3 bg-accent text-dark rounded-lg font-semibold hover:bg-yellow-400 transition-colors flex items-center justify-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                View Impact
              </Link>
            </div>
            
            <p className="mt-4 text-xs text-gray-500">
              You'll receive an email confirmation shortly with your donation receipt.
            </p>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-dark text-white py-8 mt-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="font-bold text-lg">Maharashtra Schools</h3>
              <p className="text-secondary text-sm">Transparent. Verified. Impactful.</p>
            </div>
            <div className="flex space-x-4">
              <Link to="/" className="text-secondary hover:text-accent">Home</Link>
              <Link to="/select-role" className="text-secondary hover:text-accent">Join</Link>
              <Link to="/explore" className="text-secondary hover:text-accent">Explore</Link>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-6 pt-6">
            <p className="text-sm text-secondary">© 2025 Maharashtra Schools Facility Tracker. Built with ❤️ for better education.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ExplorePage;