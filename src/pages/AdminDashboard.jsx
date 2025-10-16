import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useAppContext } from '../context/AppContext';


// Fix for default markers in React-Leaflet

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons
const createCustomIcon = (color) => {
  return new L.Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(`
      <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.5 0C5.6 0 0 5.6 0 12.5c0 12.5 12.5 28.5 12.5 28.5s12.5-16 12.5-28.5C25 5.6 19.4 0 12.5 0z" fill="${color}"/>
        <circle cx="12.5" cy="12.5" r="6" fill="white"/>
      </svg>
    `)}`,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
};

// Status-based icons
const pendingIcon = createCustomIcon('#e74c3c');
const reviewIcon = createCustomIcon('#f39c12'); 
const verifiedIcon = createCustomIcon('#2ecc71');
const fulfilledIcon = createCustomIcon('#27ae60');

// High urgency variations (darker/more intense colors)
const pendingHighIcon = createCustomIcon('#c0392b');
const reviewHighIcon = createCustomIcon('#d68910');
const verifiedHighIcon = createCustomIcon('#229954');
const fulfilledHighIcon = createCustomIcon('#1e8449');



const AdminDashboard = () => {
  const { reports, updateReportStatus, user, initializeData } = useAppContext();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  
  // Filter and sort states for reports queue
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterUrgency, setFilterUrgency] = useState('All');
  const [filterFacility, setFilterFacility] = useState('All');
  const [sortBy, setSortBy] = useState('submittedDate');
  const [sortOrder, setSortOrder] = useState('desc');

  // Get admin's district (default to Thane for demo)
  const adminDistrict = user?.district || 'Thane';
  
  // Filter reports for admin's district only
  const districtReports = reports.filter(report => report.district === adminDistrict);
  
  // Ensure data is initialized
  useEffect(() => {
    if (!reports || reports.length === 0) {
      initializeData();
    }
  }, [reports, initializeData]);
  
  // Apply filters and sorting for reports queue
  const getFilteredAndSortedReports = () => {
    let filtered = [...districtReports];
    
    // Apply filters
    if (filterStatus !== 'All') {
      filtered = filtered.filter(report => report.status === filterStatus);
    }
    if (filterUrgency !== 'All') {
      filtered = filtered.filter(report => report.urgency === filterUrgency);
    }
    if (filterFacility !== 'All') {
      filtered = filtered.filter(report => report.facility === filterFacility);
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      let aVal, bVal;
      
      switch (sortBy) {
        case 'urgency':
          const urgencyOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
          aVal = urgencyOrder[a.urgency] || 0;
          bVal = urgencyOrder[b.urgency] || 0;
          break;
        case 'cost':
          aVal = a.estimatedCost || 0;
          bVal = b.estimatedCost || 0;
          break;
        case 'progress':
          aVal = a.progress || 0;
          bVal = b.progress || 0;
          break;
        case 'submittedDate':
        default:
          aVal = new Date(a.submittedDate).getTime();
          bVal = new Date(b.submittedDate).getTime();
          break;
      }
      
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    });
    
    return filtered;
  };
  
  const filteredReports = getFilteredAndSortedReports();

  const getMarkerIcon = (status, urgency) => {
    const isHighUrgency = urgency === 'High';
    
    switch (status) {
      case 'Pending': return isHighUrgency ? pendingHighIcon : pendingIcon;
      case 'Under Review': return isHighUrgency ? reviewHighIcon : reviewIcon;
      case 'Verified': return isHighUrgency ? verifiedHighIcon : verifiedIcon;
      case 'Fulfilled': return isHighUrgency ? fulfilledHighIcon : fulfilledIcon;
      default: return isHighUrgency ? pendingHighIcon : pendingIcon;
    }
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

  const handleStatusUpdate = (reportId, newStatus) => {
    updateReportStatus(reportId, newStatus);
    setSelectedReport(null);
  };

  // High urgency reports for overview
  const highUrgencyReports = districtReports.filter(r => r.urgency === 'High' && r.status !== 'Fulfilled');
  
  const stats = {
    pending: districtReports.filter(r => r.status === 'Pending').length,
    verifiedToday: districtReports.filter(r => r.status === 'Verified').length,
    underReview: districtReports.filter(r => r.status === 'Under Review').length,
    urgent: highUrgencyReports.length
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
          <h2 className="text-xl font-bold text-white">Government Portal</h2>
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
                Dashboard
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
                Reports Queue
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
        <header className="bg-white shadow-sm border-b p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-dark">
                {activeSection === 'dashboard' && 'Admin Dashboard'}
                {activeSection === 'reports' && 'Reports Queue'}
                {activeSection === 'profile' && 'Admin Profile'}
                {activeSection === 'help' && 'Help Center'}
              </h1>
              <p className="text-gray-600 mt-1">
                {activeSection === 'dashboard' && 'Monitor and verify facility reports across Thane district'}
                {activeSection === 'reports' && 'Review and manage pending facility reports'}
                {activeSection === 'profile' && 'Manage your administrator profile'}
                {activeSection === 'help' && 'Get help and support documentation'}
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <span className="bg-accent text-dark px-3 py-1 rounded-full text-sm font-semibold">
                Admin: G
              </span>
            </div>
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
                    <div className="bg-review/10 p-2 sm:p-3 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-review" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <div className="text-xl sm:text-2xl font-bold text-review">{stats.pending}</div>
                      <div className="text-xs sm:text-sm text-gray-600">Pending Reports</div>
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
                      <div className="text-2xl font-bold text-verified">{stats.verifiedToday}</div>
                      <div className="text-sm text-gray-600">Verified Today</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <div className="text-2xl font-bold text-primary">{stats.underReview}</div>
                      <div className="text-sm text-gray-600">Under Review</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center">
                    <div className="bg-pending/10 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-pending" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <div className="text-2xl font-bold text-pending">{stats.urgent}</div>
                      <div className="text-sm text-gray-600">Urgent Issues</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* High Urgency Reports Section */}
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 mb-6 sm:mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-dark">🚨 High Urgency Reports - {adminDistrict}</h3>
                  <span className="bg-pending text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {highUrgencyReports.length} Urgent
                  </span>
                </div>
                {highUrgencyReports.length > 0 ? (
                  <div className="space-y-4">
                    {highUrgencyReports.slice(0, 3).map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-4 bg-pending/5 border border-pending/20 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-dark">{report.facility}</h4>
                            <span className="bg-pending text-white px-2 py-1 rounded text-xs font-medium">
                              HIGH URGENCY
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">
                            <strong>{report.school}</strong>
                          </p>
                          <p className="text-sm text-gray-600 line-clamp-2">{report.description}</p>
                        </div>
                        <div className="ml-4">
                          {report.status === 'Pending' && (
                            <button
                              onClick={() => handleStatusUpdate(report.id, 'Under Review')}
                              className="px-4 py-2 bg-review text-white rounded-lg text-sm hover:bg-review/90 transition-colors"
                            >
                              Review Now
                            </button>
                          )}
                          {report.status === 'Under Review' && (
                            <button
                              onClick={() => handleStatusUpdate(report.id, 'Verified')}
                              className="px-4 py-2 bg-verified text-white rounded-lg text-sm hover:bg-verified/90 transition-colors"
                            >
                              Verify
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>No high urgency reports pending in {adminDistrict} district</p>
                    <p className="text-sm mt-2">All high priority issues have been addressed</p>
                  </div>
                )}
              </div>

              {/* Map Section */}
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 mb-6 sm:mb-8">
                <div className="mb-4">
                  <h2 className="text-xl font-bold text-dark mb-2">{adminDistrict} District School Reports Map</h2>
                  <p className="text-gray-600">Interactive map view of all school reports in your district</p>
                </div>
                
                {/* Map Legend */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="flex flex-wrap gap-4 mb-3">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-pending rounded-full mr-2"></div>
                      <span className="text-sm">Pending</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-review rounded-full mr-2"></div>
                      <span className="text-sm">Under Review</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-verified rounded-full mr-2"></div>
                      <span className="text-sm">Verified</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-verified rounded-full mr-2 opacity-75"></div>
                      <span className="text-sm">Fulfilled</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-600 border-t pt-2">
                    <span className="font-medium">Urgency:</span> Darker colors indicate High urgency reports
                  </div>
                </div>

                <div className="mb-2 text-sm text-gray-600">
                  Showing {districtReports.length} reports on map from {adminDistrict} district
                </div>
                
                <div style={{ height: '400px' }} className="rounded-lg overflow-hidden">
                  <MapContainer 
                    center={districtReports.length > 0 ? districtReports[0].coords : [19.2183, 72.9781]} 
                    zoom={districtReports.length <= 4 ? 11 : 10} 
                    style={{ height: '100%', width: '100%' }}
                    key={`map-${districtReports.length}-${adminDistrict}`}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    />
                    {districtReports.map((report) => (
                        <Marker
                          key={`marker-${report.id}`}
                          position={report.coords}
                          icon={getMarkerIcon(report.status, report.urgency)}
                        >
                          <Popup>
                            <div className="p-2">
                              <h3 className="font-bold text-sm mb-2">{report.school}</h3>
                              <p className="text-sm mb-2"><strong>Facility:</strong> {report.facility}</p>
                              <p className="text-sm mb-2"><strong>Status:</strong> 
                                <span className={`ml-1 px-2 py-1 rounded text-xs ${getStatusColor(report.status)}`}>
                                  {report.status}
                                </span>
                              </p>
                              <p className="text-sm mb-2"><strong>Urgency:</strong> 
                                <span className={`ml-1 px-2 py-1 rounded text-xs ${getUrgencyColor(report.urgency)}`}>
                                  {report.urgency}
                                </span>
                              </p>
                              <p className="text-sm mb-2"><strong>Cost:</strong> ₹{report.estimatedCost?.toLocaleString()}</p>
                              <button
                                onClick={() => setSelectedReport(report)}
                                className="bg-primary text-white px-3 py-1 rounded text-xs mt-2 hover:bg-primary/90"
                              >
                                View Details
                              </button>
                            </div>
                          </Popup>
                        </Marker>
                    ))}
                  </MapContainer>
                </div>
              </div>
            </div>
          )}


          {/* Reports Queue View */}
          {activeSection === 'reports' && (
            <div className="space-y-6">
              {/* Filter Controls */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-dark mb-1">Reports Queue</h2>
                    <p className="text-gray-600 text-sm">
                      Showing {filteredReports.length} of {districtReports.length} reports
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-4">
                    {/* Status Filter */}
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    >
                      <option value="All">All Status</option>
                      <option value="Pending">Pending</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Verified">Verified</option>
                      <option value="Fulfilled">Fulfilled</option>
                    </select>
                    
                    {/* Urgency Filter */}
                    <select
                      value={filterUrgency}
                      onChange={(e) => setFilterUrgency(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    >
                      <option value="All">All Urgency</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                    
                    {/* Facility Filter */}
                    <select
                      value={filterFacility}
                      onChange={(e) => setFilterFacility(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    >
                      <option value="All">All Facilities</option>
                      <option value="Ceiling Fans">Ceiling Fans</option>
                      <option value="Computers">Computers</option>
                      <option value="Desks">Desks</option>
                      <option value="Drinking Water">Drinking Water</option>
                      <option value="Lab Equipment">Lab Equipment</option>
                      <option value="Library Books">Library Books</option>
                      <option value="Playground Equipment">Playground Equipment</option>
                      <option value="Roof Repair">Roof Repair</option>
                      <option value="Toilets">Toilets</option>
                    </select>
                  </div>
                </div>
                
                {/* Sort Controls */}
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-100">
                  <span className="text-sm font-medium text-gray-700">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                  >
                    <option value="submittedDate">Date Submitted</option>
                    <option value="urgency">Urgency</option>
                    <option value="cost">Cost</option>
                    <option value="progress">Progress</option>
                  </select>
                  
                  <button
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium transition-colors"
                  >
                    {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
                  </button>
                  
                  <button
                    onClick={() => {
                      setFilterStatus('All');
                      setFilterUrgency('All');
                      setFilterFacility('All');
                      setSortBy('submittedDate');
                      setSortOrder('desc');
                    }}
                    className="px-3 py-1 text-primary hover:bg-primary/10 rounded text-sm font-medium transition-colors"
                  >
                    🔄 Reset Filters
                  </button>
                </div>
              </div>
              
              {/* Reports List */}
              {filteredReports.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                  <div className="text-6xl mb-4">🔍</div>
                  <h2 className="text-xl font-bold text-dark mb-2">No Reports Match Your Filters</h2>
                  <p className="text-gray-600">Try adjusting your filters to see more reports.</p>
                </div>
              ) : (
                filteredReports.map((report) => (
                <div key={report.id} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-dark">{report.facility}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(report.status)}`}>
                          {report.status}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(report.urgency)}`}>
                          {report.urgency} Urgency
                        </span>
                      </div>
                      
                      <div className="text-sm text-gray-600 mb-3">
                        <strong>{report.school}</strong> • {report.district} • Submitted: {report.submittedDate}
                      </div>
                      
                      <p className="text-gray-600 mb-4">{report.description}</p>
                      
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <span className="text-sm text-gray-500">Quantity</span>
                          <div className="font-semibold">{report.quantity}</div>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Estimated Cost</span>
                          <div className="font-semibold">₹{report.estimatedCost?.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Coordinates</span>
                          <div className="font-semibold text-xs">{report.coords.join(', ')}</div>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Progress</span>
                          <div className="font-semibold">{Math.round(report.progress * 100)}%</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 mt-4 lg:mt-0 lg:ml-6">
                      {report.status === 'Pending' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(report.id, 'Under Review')}
                            className="px-4 py-2 bg-review text-white rounded-lg text-sm hover:bg-review/90"
                          >
                            Mark Under Review
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(report.id, 'Verified')}
                            className="px-4 py-2 bg-verified text-white rounded-lg text-sm hover:bg-verified/90"
                          >
                            Verify
                          </button>
                        </>
                      )}
                      
                      {report.status === 'Under Review' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(report.id, 'Verified')}
                            className="px-4 py-2 bg-verified text-white rounded-lg text-sm hover:bg-verified/90"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(report.id, 'Pending')}
                            className="px-4 py-2 bg-pending text-white rounded-lg text-sm hover:bg-pending/90"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      
                      {report.status === 'Verified' && (
                        <button
                          onClick={() => handleStatusUpdate(report.id, 'Fulfilled')}
                          className="px-4 py-2 bg-gray-600 text-white rounded-lg text-sm hover:bg-gray-700"
                        >
                          Mark Fulfilled
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                ))
              )}
            </div>
          )}

          {/* Other sections placeholder */}
          {activeSection === 'profile' && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-verified/10 p-4 rounded-full">
                    <svg className="w-8 h-8 text-verified" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-dark">Administrator Profile</h2>
                    <p className="text-gray-600">Manage your government administrator information</p>
                  </div>
                </div>
              </div>

              {/* Admin Information */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-dark mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user?.name || 'District Education Officer'}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verified focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Government ID</label>
                    <input
                      type="text"
                      defaultValue={user?.id || 'GOV001234'}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" 
                      disabled
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Designation</label>
                    <input
                      type="text"
                      defaultValue="District Education Officer"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verified focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                    <input
                      type="text"
                      defaultValue="Education Department"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verified focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
                    <input
                      type="text"
                      defaultValue={adminDistrict}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" 
                      disabled
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Office Location</label>
                    <input
                      type="text"
                      defaultValue={`${adminDistrict} Collectorate`}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verified focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-dark mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Official Email</label>
                    <input
                      type="email"
                      defaultValue="deo.thane@maharashtra.gov.in"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verified focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Office Phone</label>
                    <input
                      type="tel"
                      defaultValue="+91 22 2534 1000"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verified focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
                    <input
                      type="tel"
                      defaultValue="+91 98765 43210"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verified focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Years of Service</label>
                    <input
                      type="number"
                      defaultValue="15"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verified focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* District Statistics */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-dark mb-4">{adminDistrict} District Overview</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="bg-primary/10 p-4 rounded-lg mb-2">
                      <svg className="w-6 h-6 text-primary mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-2M7 21h2m-2 0H3m2-5h4m10 0h4" />
                      </svg>
                    </div>
                    <div className="text-2xl font-bold text-dark">{districtReports.length}</div>
                    <div className="text-sm text-gray-600">Total Reports</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-verified/10 p-4 rounded-lg mb-2">
                      <svg className="w-6 h-6 text-verified mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="text-2xl font-bold text-dark">{stats.verifiedToday}</div>
                    <div className="text-sm text-gray-600">Verified Reports</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-pending/10 p-4 rounded-lg mb-2">
                      <svg className="w-6 h-6 text-pending mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div className="text-2xl font-bold text-dark">{stats.urgent}</div>
                    <div className="text-sm text-gray-600">Urgent Issues</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-review/10 p-4 rounded-lg mb-2">
                      <svg className="w-6 h-6 text-review mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="text-2xl font-bold text-dark">{stats.pending}</div>
                    <div className="text-sm text-gray-600">Pending Reviews</div>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-end space-x-4">
                  <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    Cancel
                  </button>
                  <button className="px-6 py-2 bg-verified text-white rounded-lg hover:bg-verified/90 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'help' && (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="text-6xl mb-4">📚</div>
              <h2 className="text-xl font-bold text-dark mb-2">Help & Documentation</h2>
              <p className="text-gray-600">Administrator documentation and support resources would be available here.</p>
            </div>
          )}
        </main>
      </div>

      {/* Report Details Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-dark">Report Details</h2>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-500">School</span>
                  <div className="font-semibold">{selectedReport.school}</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">District</span>
                  <div className="font-semibold">{selectedReport.district}</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Facility</span>
                  <div className="font-semibold">{selectedReport.facility}</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Quantity</span>
                  <div className="font-semibold">{selectedReport.quantity}</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Urgency</span>
                  <div>
                    <span className={`px-2 py-1 rounded text-sm font-medium ${getUrgencyColor(selectedReport.urgency)}`}>
                      {selectedReport.urgency}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Status</span>
                  <div>
                    <span className={`px-2 py-1 rounded text-sm font-medium ${getStatusColor(selectedReport.status)}`}>
                      {selectedReport.status}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-sm text-gray-500">Description</span>
                <div className="mt-1 p-4 bg-gray-50 rounded-lg">{selectedReport.description}</div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setSelectedReport(null)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                {selectedReport.status === 'Pending' && (
                  <button
                    onClick={() => handleStatusUpdate(selectedReport.id, 'Verified')}
                    className="flex-1 px-6 py-3 bg-verified text-white rounded-lg font-semibold hover:bg-verified/90 transition-colors"
                  >
                    Verify Report
                  </button>
                )}
              </div>
            </div>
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

export default AdminDashboard;