import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { reports as initialReports } from '../data/mockData';

const AppContext = createContext();

// Helper functions for localStorage
const getFromLocalStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error getting ${key} from localStorage:`, error);
    return defaultValue;
  }
};

const saveToLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

// Initialize state with localStorage data or defaults
const getInitialState = () => {
  const savedReports = getFromLocalStorage('schoolReports', null);
  
  return {
    reports: savedReports || initialReports,
    user: getFromLocalStorage('currentUser', null),
    selectedDistrict: getFromLocalStorage('selectedDistrict', 'All Districts'),
    selectedFacility: getFromLocalStorage('selectedFacility', 'All Facilities'),
    selectedUrgency: getFromLocalStorage('selectedUrgency', 'All')
  };
};

const initialState = getInitialState();

function appReducer(state, action) {
  let newState;
  
  switch (action.type) {
    case 'ADD_REPORT':
      const newReport = {
        ...action.payload,
        id: Math.max(...state.reports.map(r => r.id)) + 1,
        status: 'Pending',
        progress: 0,
        submittedDate: new Date().toLocaleDateString()
      };
      newState = {
        ...state,
        reports: [...state.reports, newReport]
      };
      saveToLocalStorage('schoolReports', newState.reports);
      return newState;
    
    case 'UPDATE_REPORT_STATUS':
      newState = {
        ...state,
        reports: state.reports.map(report =>
          report.id === action.payload.id
            ? { ...report, status: action.payload.status }
            : report
        )
      };
      saveToLocalStorage('schoolReports', newState.reports);
      return newState;
    
    case 'UPDATE_REPORT_PROGRESS':
      newState = {
        ...state,
        reports: state.reports.map(report =>
          report.id === action.payload.id
            ? { ...report, progress: Math.min(1, report.progress + action.payload.amount) }
            : report
        )
      };
      saveToLocalStorage('schoolReports', newState.reports);
      return newState;
    
    case 'SET_FILTERS':
      newState = {
        ...state,
        selectedDistrict: action.payload.district || state.selectedDistrict,
        selectedFacility: action.payload.facility || state.selectedFacility,
        selectedUrgency: action.payload.urgency || state.selectedUrgency
      };
      saveToLocalStorage('selectedDistrict', newState.selectedDistrict);
      saveToLocalStorage('selectedFacility', newState.selectedFacility);
      saveToLocalStorage('selectedUrgency', newState.selectedUrgency);
      return newState;
    
    case 'SET_USER':
      newState = {
        ...state,
        user: action.payload
      };
      saveToLocalStorage('currentUser', newState.user);
      return newState;
      
    case 'INITIALIZE_DATA':
      // Force initialize with mock data if localStorage is empty
      newState = {
        ...state,
        reports: action.payload || initialReports
      };
      saveToLocalStorage('schoolReports', newState.reports);
      return newState;
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  // Initialize data on component mount
  useEffect(() => {
    const savedReports = getFromLocalStorage('schoolReports', null);
    
    // If no saved reports, initialize with mock data
    if (!savedReports || savedReports.length === 0) {
      console.log('Initializing with mock data...');
      dispatch({ type: 'INITIALIZE_DATA', payload: initialReports });
    } else {
      console.log('Loaded reports from localStorage:', savedReports.length);
    }
  }, []);
  
  const value = {
    ...state,
    dispatch,
    addReport: (reportData) => dispatch({ type: 'ADD_REPORT', payload: reportData }),
    updateReportStatus: (id, status) => dispatch({ type: 'UPDATE_REPORT_STATUS', payload: { id, status } }),
    updateReportProgress: (id, amount) => dispatch({ type: 'UPDATE_REPORT_PROGRESS', payload: { id, amount } }),
    setFilters: (filters) => dispatch({ type: 'SET_FILTERS', payload: filters }),
    setUser: (user) => dispatch({ type: 'SET_USER', payload: user }),
    initializeData: () => dispatch({ type: 'INITIALIZE_DATA', payload: initialReports }),
    clearData: () => {
      localStorage.clear();
      dispatch({ type: 'INITIALIZE_DATA', payload: initialReports });
    }
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}