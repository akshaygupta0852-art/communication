import { useState, useEffect, useContext, createContext } from 'react'

const dataContext = createContext();

export const DataProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') || false);
  const [role, setRole] = useState(JSON.parse(localStorage.getItem('user'))?.role || null);
  const [student, setStudent] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [stats, setStats] = useState(null);
  const [leaderboard, setLeaderboard] = useState(null);
  const [activePoll, setActivePoll] = useState(null);
  const [modules, setModules] = useState(null);

  const fetchModules = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/syllabus/all`);
      const data = await response.json();
      if (data.type === 'success') {
        setModules(data.modules);
      } else {
        // Do something on error, e.g., show an error message
      }
    } catch (error) {
      console.error('Error fetching modules:', error);
    }
  };

  useEffect(() => {
    fetchModules();
  }, [fetchModules]);

  return (
    <dataContext.Provider value={{ isLoggedIn, setIsLoggedIn, role, setRole, student, setStudent, stats, setStats, leaderboard, setLeaderboard, activePoll, setActivePoll, modules, setModules }}>
      {children}
    </dataContext.Provider>
  );
};

export const useData = () => {
  return useContext(dataContext);
};