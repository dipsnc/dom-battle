import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role') || 'school';
  const { setUser } = useAppContext();
  
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    password: '',
    name: '',
    district: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const getRoleConfig = () => {
    switch (role) {
      case 'school':
        return {
          title: 'School Portal',
          idLabel: 'School ID',
          idPlaceholder: 'Enter your school ID',
          redirect: '/school',
          icon: '🏫',
          color: 'primary'
        };
      case 'government':
        return {
          title: 'Validator',
          idLabel: 'Validator ID',
          idPlaceholder: 'Enter your validator ID',
          redirect: '/admin',
          icon: '🏛️',
          color: 'verified'
        };
      case 'public':
        return {
          title: 'Donator Portal',
          idLabel: 'Aadhaar Number',
          idPlaceholder: 'Enter your Aadhaar number',
          redirect: '/explore',
          icon: '👥',
          color: 'accent'
        };
      default:
        return {
          title: 'Login',
          idLabel: 'ID',
          idPlaceholder: 'Enter your ID',
          redirect: '/',
          icon: '🔐',
          color: 'primary'
        };
    }
  };

  const config = getRoleConfig();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isSignup) {
      // Signup validation
      if (!formData.name || !formData.district) {
        setError('Please fill in all required fields');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
    }

    if (!formData.id || !formData.password) {
      setError('Please enter your ID and password');
      return;
    }

    // Simple validation for demo
    if (role === 'public' && formData.id.length !== 12) {
      setError('Aadhaar number must be 12 digits');
      return;
    }

    // Set user in context (in real app, this would be API call)
    const userData = {
      id: formData.id,
      name: formData.name || `${config.title} User`,
      role: role,
      district: formData.district || 'Thane'
    };
    
    setUser(userData);
    navigate(config.redirect);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-dark text-white flex items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className={`inline-block bg-${config.color}/20 p-3 sm:p-4 rounded-full mb-3 sm:mb-4`}>
              <span className="text-2xl sm:text-3xl">{config.icon}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2 leading-tight">
              {isSignup ? 'Sign Up' : 'Login'} - {config.title}
            </h1>
            <p className="text-secondary text-sm sm:text-base">
              {isSignup ? 'Create your account' : 'Welcome back! Please sign in to continue.'}
            </p>
          </div>

          {/* Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {error && (
                <div className="bg-pending/20 border border-pending/50 rounded-lg p-3 text-pending text-xs sm:text-sm">
                  {error}
                </div>
              )}

              {/* ID Field */}
              <div>
                <label className="block text-xs sm:text-sm font-medium mb-2">{config.idLabel} *</label>
                <input
                  type="text"
                  name="id"
                  value={formData.id}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:border-accent focus:ring-2 focus:ring-accent/50 focus:outline-none text-sm sm:text-base"
                  placeholder={config.idPlaceholder}
                  required
                />
              </div>

              {/* Signup specific fields */}
              {isSignup && (
                <>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:border-accent focus:ring-2 focus:ring-accent/50 focus:outline-none text-sm sm:text-base"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {role === 'school' ? 'School District' : 'District'} *
                    </label>
                    <select
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white focus:border-accent focus:ring-2 focus:ring-accent/50 focus:outline-none"
                      required
                    >
                      <option value="">Select District</option>
                      <option value="Pune">Pune</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Nagpur">Nagpur</option>
                      <option value="Ratnagiri">Ratnagiri</option>
                      <option value="Sindhudurg">Sindhudurg</option>
                      <option value="Kolhapur">Kolhapur</option>
                    </select>
                  </div>
                </>
              )}

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium mb-2">Password *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:border-accent focus:ring-2 focus:ring-accent/50 focus:outline-none"
                  placeholder="Enter your password"
                  required
                />
              </div>

              {/* Confirm Password for Signup */}
              {isSignup && (
                <div>
                  <label className="block text-sm font-medium mb-2">Confirm Password *</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:border-accent focus:ring-2 focus:ring-accent/50 focus:outline-none"
                    placeholder="Confirm your password"
                    required
                  />
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full bg-${config.color} text-white py-2 sm:py-3 px-4 rounded-lg font-semibold hover:bg-${config.color}/90 transition-colors text-sm sm:text-base`}
              >
                {isSignup ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            {/* Toggle Login/Signup */}
            <div className="mt-6 text-center">
              <p className="text-secondary text-sm">
                {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  onClick={() => setIsSignup(!isSignup)}
                  className="text-accent hover:underline font-semibold"
                >
                  {isSignup ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </div>

            {/* Back Link */}
            <div className="mt-6 text-center">
              <Link
                to="/select-role"
                className="text-secondary hover:text-accent text-sm flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Role Selection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;