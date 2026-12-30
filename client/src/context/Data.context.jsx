import { useState, useEffect, useContext, createContext, useCallback } from 'react'
import { useToast } from './Toast.context';

const dataContext = createContext();

export const DataProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') || false);
  const [student, setStudent] = useState(null);
  const [stats, setStats] = useState(null);
  const [leaderboard, setLeaderboard] = useState(null);
  const [activePoll, setActivePoll] = useState(null);
  const [libraryResources, setLibraryResources] = useState(null);
  const [modules, setModules] = useState(null);
  const [pdfs, setPdfs] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [test, setTest] = useState(null);
  const [totalMembers, setTotalMembers] = useState(null);
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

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
    if (data.type === 'error') {
      showToast(data.type, data.message || 'Failed to fetch modules.');
    }
  } catch (error) {
    console.error('Error fetching modules:', error);
    showToast('error', error || 'An error occurred while fetching modules.');
  }
}, []);


const fetchLeaderboard = useCallback(async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/data/leaderboard`,{
      Method: 'GET',
      credentials: 'include'
    });
    const data = await response.json();
    if (data.type === 'success') {
      
      setLeaderboard(data.leaderboard);
    }
    if (data.type === 'error') {
      showToast(data.type, data.message || 'Failed to fetch leaderboard.');
    }
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    showToast('error', error || 'An error occurred while fetching leaderboard.');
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
    if (data.type === 'error') {
      showToast(data.type, data.message || 'Failed to fetch PDFs.');
    }
  } catch (error) {
    console.error('Error fetching PDFs:', error);
    showToast('error', error || 'An error occurred while fetching PDFs.');
  }
}, []);

// User data fetching function

const fetchUserData = useCallback(async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/user`, { 
      Method: 'GET',
      credentials: 'include' });
    const data = await response.json();
    if (data.type === 'success') {
      setStudent(data.student);
    }
    if (data.type === 'error') {
      showToast(data.type, data.message || 'Failed to fetch user data.');
    }
  } catch (error) {
    console.error('Error fetching user data:', error);
    showToast('error', error || 'An error occurred while fetching user data.');
  }
}, []);

// fetch library resources function

const fetchLibraryResources = useCallback(async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/library/all`, {
      Method: 'GET',
    });
    const data = await response.json();
    if (data.type === 'success') {
      setLibraryResources(data.libraryResources);
    }
    if (data.type === 'error') {
      showToast(data.type, data.message || 'Failed to fetch library resources.');
    }
  } catch (error) {
    console.error('Error fetching library resources:', error);
    showToast('error', error || 'An error occurred while fetching library resources.');
  }
}, []);

const fetchTotalMembers = useCallback(async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/students/total-members`, {
      method: 'GET',
      credentials: 'include'
    });
    const data = await response.json();
    if (data.type === 'success') {
      setTotalMembers(data.allStudents);
    }
    if (data.type === 'error') {
      showToast(data.type, data.message || 'Failed to fetch total members.');
    }
  } catch (error) {
    console.error('Error fetching total members:', error);
    showToast('error', error || 'An error occurred while fetching total members.');
  }
}, []);

useEffect(() => {
  fetchModules();
  fetchPdfs();
  fetchLeaderboard();
  fetchUserData();
  fetchLibraryResources();
  fetchTotalMembers();
}, [fetchModules, fetchPdfs, fetchLibraryResources, fetchLeaderboard, fetchUserData, fetchTotalMembers, refreshKey]);

  return (
    <dataContext.Provider value={{ isLoggedIn, pdfs, test,
    libraryResources, setLibraryResources,
    loading, setLoading,
    totalMembers, setTotalMembers,
    setTest, setPdfs, setRefreshKey, setIsLoggedIn, student, setStudent, stats, setStats, leaderboard, setLeaderboard, activePoll, setActivePoll, modules, setModules }}>
      {children}
    </dataContext.Provider>
  );
};

export const useData = () => {
  return useContext(dataContext);
};