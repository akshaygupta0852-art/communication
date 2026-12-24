import { useState, useEffect, useContext, createContext, useCallback } from 'react'

const dataContext = createContext();

export const DataProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') || false);
  const [student, setStudent] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [stats, setStats] = useState(null);
  const [leaderboard, setLeaderboard] = useState(null);
  const [activePoll, setActivePoll] = useState(null);
  const [modules, setModules] = useState(null);
  const [pdfs, setPdfs] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

 const fetchModules = useCallback(async () => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/admin/syllabus/all`,
      { credentials: 'include' }
    );
    setRefreshKey(0);
    const data = await response.json();

    if (data.type === 'success') {
      setModules(data.modules);
    }
  } catch (error) {
    console.error('Error fetching modules:', error);
  }
}, []);
const fetchPdfs = useCallback(async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/syllabus/modules/pdfs`, { credentials: 'include' });
    setRefreshKey(0);
    const data = await response.json();

    if (data.type === 'success') {
      setPdfs(data.pdfs);
    }
  } catch (error) {
    console.error('Error fetching PDFs:', error);
  }
}, []);

useEffect(() => {
  fetchModules();
  fetchPdfs();
}, [fetchModules, fetchPdfs, refreshKey]);

  return (
    <dataContext.Provider value={{ isLoggedIn, pdfs, setPdfs, setRefreshKey, setIsLoggedIn, student, setStudent, stats, setStats, leaderboard, setLeaderboard, activePoll, setActivePoll, modules, setModules }}>
      {children}
    </dataContext.Provider>
  );
};

export const useData = () => {
  return useContext(dataContext);
};