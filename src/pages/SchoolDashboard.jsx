import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { facilityTypes, urgencyLevels } from '../data/mockData';

const SchoolDashboard = () => {
  const { reports, addReport, user, initializeData } = useAppContext();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNewReportForm, setShowNewReportForm] = useState(false);

  // Get current school name (from user context or default to one of our mock schools)
  const currentSchoolName = 'Government Primary School Thane West';
  
  // Filter reports for this specific school only
  const schoolReports = reports.filter(report => 
    report.school === currentSchoolName
  );
  
  // Ensure data is initialized
  useEffect(() => {
    if (!reports || reports.length === 0) {
      initializeData();
    }
  }, [reports, initializeData]);
  

  const stats = {
    total: schoolReports.length,
    verified: schoolReports.filter(r => r.status === 'Verified').length,
    pending: schoolReports.filter(r => r.status === 'Pending').length,
    fulfilled: schoolReports.filter(r => r.status === 'Fulfilled').length
  };

  const [formData, setFormData] = useState({
    school: currentSchoolName,
    district: user?.district || 'Thane',
    facility: '',
    quantity: '',
    urgency: 'Medium',
    description: '',
    estimatedCost: '',
    coords: [19.2183, 72.9781] // Thane West coordinates
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addReport(formData);
    setFormData({
      school: currentSchoolName,
      district: user?.district || 'Thane',
      facility: '',
      quantity: '',
      urgency: 'Medium',
      description: '',
      estimatedCost: '',
      coords: [19.2183, 72.9781]
    });
    setShowNewReportForm(false);
    setActiveSection('dashboard');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'text-pending bg-pending/10';
      case 'Under Review': return 'text-review bg-review/10';
      case 'Verified': return 'text-verified bg-verified/10';
      case 'Fulfilled': return 'text-verified bg-verified/20';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'High': return 'bg-pending text-white';
      case 'Medium': return 'bg-review text-white';
      case 'Low': return 'bg-gray-500 text-white';
      default: return 'bg-gray-400 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-light">
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-primary text-white p-3 rounded-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-64 bg-dark text-white transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-6">
          <h2 className="text-xl font-bold text-white">School Portal</h2>
        </div>
        
        <nav className="mt-6">
          <div className="px-6 mb-2">
            <span className="text-xs text-secondary uppercase tracking-wider">Menu</span>
          </div>
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => {setActiveSection('dashboard'); setSidebarOpen(false);}}
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-primary transition-colors ${activeSection === 'dashboard' ? 'bg-primary text-accent' : ''}`}
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
                </svg>
                Overview
              </button>
            </li>
            <li>
              <button
                onClick={() => {setActiveSection('reports'); setSidebarOpen(false);}}
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-primary transition-colors ${activeSection === 'reports' ? 'bg-primary text-accent' : ''}`}
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                My Reports
              </button>
            </li>
            <li>
              <button
                onClick={() => {setActiveSection('profile'); setSidebarOpen(false);}}
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-primary transition-colors ${activeSection === 'profile' ? 'bg-primary text-accent' : ''}`}
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Profile
              </button>
            </li>
            <li>
              <button
                onClick={() => {setActiveSection('help'); setSidebarOpen(false);}}
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-primary transition-colors ${activeSection === 'help' ? 'bg-primary text-accent' : ''}`}
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Help
              </button>
            </li>
          </ul>
        </nav>

        <div className="absolute bottom-0 w-full p-6">
          <Link 
            to="/"
            className="flex items-center text-secondary hover:text-accent transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="bg-white shadow-sm border-b p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-dark">
                {activeSection === 'dashboard' && 'Overview'}
                {activeSection === 'reports' && 'My Reports'}
                {activeSection === 'profile' && 'School Profile'}
                {activeSection === 'help' && 'Help'}
              </h1>
              <p className="text-gray-600 mt-1">
                {activeSection === 'dashboard' && 'Track and manage your facility reports'}
                {activeSection === 'reports' && 'Manage your facility requests'}
                {activeSection === 'profile' && 'Update your school information and settings'}
                {activeSection === 'help' && 'Get help and support'}
              </p>
            </div>
            {activeSection === 'dashboard' && (
              <button
                onClick={() => setShowNewReportForm(true)}
                className="mt-4 sm:mt-0 bg-accent text-dark px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Report
              </button>
            )}
          </div>
        </header>

        <main className="p-4 sm:p-6">
          {/* Dashboard View */}
          {activeSection === 'dashboard' && (
            <div>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
                  <div className="flex items-center">
                    <div className="bg-primary/10 p-2 sm:p-3 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <div className="text-xl sm:text-2xl font-bold text-dark">{stats.total}</div>
                      <div className="text-xs sm:text-sm text-gray-600">Total Reports</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center">
                    <div className="bg-verified/10 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-verified" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <div className="text-2xl font-bold text-verified">{stats.verified}</div>
                      <div className="text-sm text-gray-600">Verified</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center">
                    <div className="bg-review/10 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-review" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <div className="text-2xl font-bold text-review">{stats.pending}</div>
                      <div className="text-sm text-gray-600">Pending</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center">
                    <div className="bg-gray-100 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <div className="text-2xl font-bold text-dark">{stats.fulfilled}</div>
                      <div className="text-sm text-gray-600">Fulfilled</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Reports */}
              <div className="bg-white rounded-xl shadow-sm">
                <div className="p-4 sm:p-6 border-b">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg sm:text-xl font-bold text-dark">Recent Reports</h2>
                    <Link to="#" className="text-primary hover:text-primary/80 text-xs sm:text-sm font-medium">
                      View All →
                    </Link>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  {schoolReports.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>No reports found for {currentSchoolName}</p>
                      <p className="text-sm mt-2">Click "New Report" to submit your first facility request</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {schoolReports.slice(0, 3).map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-dark">{report.facility}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                              {report.status}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(report.urgency)}`}>
                              {report.urgency} Urgency
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{report.description}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>Quantity: {report.quantity}</span>
                            <span>Est. Cost: ₹{report.estimatedCost?.toLocaleString()}</span>
                            <span>Submitted: {report.submittedDate}</span>
                          </div>
                          {report.status === 'Verified' && report.progress > 0 && (
                            <div className="mt-3">
                              <div className="flex items-center justify-between text-sm mb-1">
                                <span>Fulfillment Progress</span>
                                <span>{Math.round(report.progress * 100)}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-verified h-2 rounded-full transition-all duration-300" 
                                  style={{ width: `${report.progress * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Reports View */}
          {activeSection === 'reports' && (
            <div className="space-y-6">
              {schoolReports.map((report) => (
                <div key={report.id} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <div className="flex items-center gap-3 mb-2 lg:mb-0">
                      <h3 className="text-xl font-bold text-dark">{report.facility}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(report.status)}`}>
                        {report.status}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(report.urgency)}`}>
                        {report.urgency} Urgency
                      </span>
                    </div>
                    <div className="text-sm text-gray-500">
                      Submitted: {report.submittedDate}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{report.description}</p>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div>
                      <span className="text-sm text-gray-500">Quantity</span>
                      <div className="font-semibold">{report.quantity}</div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Estimated Cost</span>
                      <div className="font-semibold">₹{report.estimatedCost?.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">District</span>
                      <div className="font-semibold">{report.district}</div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">School</span>
                      <div className="font-semibold">{report.school}</div>
                    </div>
                  </div>

                  {report.status === 'Verified' && report.progress > 0 && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium">Fulfillment Progress</span>
                        <span className="font-semibold">{Math.round(report.progress * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-verified h-3 rounded-full transition-all duration-500" 
                          style={{ width: `${report.progress * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* School Profile Section */}
          {activeSection === 'profile' && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-2M7 21h2m-2 0H3m2-5h4m10 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-dark">School Profile</h2>
                    <p className="text-gray-600">Manage your school information and settings</p>
                  </div>
                </div>
              </div>

              {/* School Information */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-dark mb-4">School Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">School Name</label>
                    <input
                      type="text"
                      defaultValue="Government Primary School Thane West"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">School ID</label>
                    <input
                      type="text"
                      defaultValue="MH36-TH-001"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" 
                      disabled
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                      <option selected>Thane</option>
                      <option>Mumbai</option>
                      <option>Pune</option>
                      <option>Nashik</option>
                      <option>Aurangabad</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Taluka</label>
                    <input
                      type="text"
                      defaultValue="Thane"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Village/Area</label>
                    <input
                      type="text"
                      defaultValue="Thane West"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">PIN Code</label>
                    <input
                      type="text"
                      defaultValue="400601"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-dark mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Principal Name</label>
                    <input
                      type="text"
                      defaultValue="Dr. Rajesh Kumar"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
                    <input
                      type="tel"
                      defaultValue="+91 98765 43210"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      defaultValue="principal@gpstw.edu.in"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Established Year</label>
                    <input
                      type="number"
                      defaultValue="1995"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* School Statistics */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-dark mb-4">School Statistics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="bg-primary/10 p-4 rounded-lg mb-2">
                      <svg className="w-6 h-6 text-primary mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                      </svg>
                    </div>
                    <div className="text-2xl font-bold text-dark">450</div>
                    <div className="text-sm text-gray-600">Total Students</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-verified/10 p-4 rounded-lg mb-2">
                      <svg className="w-6 h-6 text-verified mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="text-2xl font-bold text-dark">18</div>
                    <div className="text-sm text-gray-600">Teachers</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-accent/10 p-4 rounded-lg mb-2">
                      <svg className="w-6 h-6 text-accent mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-2M7 21h2m-2 0H3m2-5h4m10 0h4" />
                      </svg>
                    </div>
                    <div className="text-2xl font-bold text-dark">12</div>
                    <div className="text-sm text-gray-600">Classrooms</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-review/10 p-4 rounded-lg mb-2">
                      <svg className="w-6 h-6 text-review mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <div className="text-2xl font-bold text-dark">{stats.total}</div>
                    <div className="text-sm text-gray-600">My Reports</div>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-end space-x-4">
                  <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    Cancel
                  </button>
                  <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'help' && (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="text-6xl mb-4">❓</div>
              <h2 className="text-xl font-bold text-dark mb-2">Help & Support</h2>
              <p className="text-gray-600">Documentation and support resources would be available here.</p>
            </div>
          )}
        </main>
      </div>

      {/* New Report Modal */}
      {showNewReportForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-dark">New Facility Report</h2>
              <button
                onClick={() => setShowNewReportForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Facility Type *
                  </label>
                  <select
                    value={formData.facility}
                    onChange={(e) => setFormData({...formData, facility: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  >
                    <option value="">Select facility type</option>
                    {facilityTypes.slice(1).map(facility => (
                      <option key={facility} value={facility}>{facility}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Urgency Level *
                  </label>
                  <select
                    value={formData.urgency}
                    onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  >
                    {urgencyLevels.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimated Cost (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.estimatedCost}
                    onChange={(e) => setFormData({...formData, estimatedCost: parseInt(e.target.value)})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Describe the facility need, current condition, and impact on students..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Supporting Photo (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-gray-600">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowNewReportForm(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-accent text-dark rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default SchoolDashboard;