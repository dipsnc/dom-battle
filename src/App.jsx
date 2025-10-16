import React from 'react';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import RoleSelection from './pages/RoleSelection';
import LoginPage from './pages/LoginPage';
import SchoolDashboard from './pages/SchoolDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ExplorePage from './pages/ExplorePage';
import Leaderboard from './pages/Leaderboard';
import './index.css'; 

function App() {
  return (
    <BrowserRouter>
    <AppProvider>
     
        <div className="App">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/select-role" element={<RoleSelection />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/school" element={<SchoolDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </div>
      
    </AppProvider>
    </BrowserRouter>
  );
}

export default App;
