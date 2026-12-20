import { useState, useContext, createContext } from 'react'

const dataContext = createContext();

export const DataProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') || false);
  const [role, setRole] = useState(JSON.parse(localStorage.getItem('user'))?.role || null);
  const [student, setStudent] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [stats, setStats] = useState(null);
  const [leaderboard, setLeaderboard] = useState(null);
  const [activePoll, setActivePoll] = useState(null);

  return (
    <dataContext.Provider value={{ isLoggedIn, setIsLoggedIn, role, setRole, student, setStudent, stats, setStats, leaderboard, setLeaderboard, activePoll, setActivePoll }}>
      {children}
    </dataContext.Provider>
  );
};

export const useData = () => {
  return useContext(dataContext);
};