import Navbar from './components/Navbar'
import { useState, useRef } from 'react';
import { lazy, Suspense } from 'react';
import Footer from './components/Footer';
import { useData } from './context/Data.context.jsx';
const HomeView = lazy(() => import('./components/HomeView')); // Lazy load HomeView component
const CurriculumView = lazy(() => import('./components/CurriculumView')); // Lazy load CurriculumView component
const Auth = lazy(()=> import('./pages/Auth')); // Lazy load Auth page
const Admin = lazy(() => import('./pages/Admin')); // Lazy load Admin page
const TesView = lazy(() => import('./components/TesView')); // Lazy load TesView component
const Leaderboard = lazy(() => import('./components/Leaderboard')); // Lazy load Leaderboard component
const Library = lazy(() => import('./components/Library')); // Lazy load Library component
const Chat = lazy(() => import('./components/Chat')); // Lazy load Chat component

const Valid_Views = [
  'home',
  'curriculum',
  'tests',
  'library',
  'leaderboard',
  'admin',
  'auth',
  'chat'
];

// setting initial view based on URL parameter, defaulting to 'home' if not present or invalid

function getInitialView() {
  let param = new URLSearchParams(window.location.search).get('view');
  if (param === 'auth' && localStorage.getItem('isLoggedIn') === 'true') {
    location.replace('/'); // Update the URL to remove the 'auth' parameter
    return 'home';
  }
  if (param && Valid_Views.includes(param)) {
    return param;
  }
  return 'home';
}

const App = () => {
  const [view, setView] = useState(getInitialView);
  const mainRef = useRef(null); // Ref for the main content area to enable scrolling to top on navigation
  const { student } = useData(); // Accessing student data from context
  // handle navigation and update URL without reloading the page

  const handleNavigate = (newView) => {
    if (newView === 'admin' && student?.role !== 'admin') {
      alert('You do not have permission to access the admin view.');
      return;
    }
    if (!Valid_Views.includes(newView)) {
      alert('Invalid view.');
      setView('home');
      window.history.replaceState({}, '', '/'); // Update the URL to remove any invalid parameter
      window.scrollTo({ top: 0, behaviour: 'auto' }); // Scroll to top when navigating
      return;
    }
    setView(newView);
    const url = newView === 'home' ? '/' : `/?view=${newView}`;
    window.history.replaceState({}, '', url);
    window.scrollTo({ top: 0, behaviour: 'auto' }); // Scroll to top when navigating
  }

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      {view === 'auth' ? <Auth setView={setView} /> :
        <><Navbar activeView={view} onNavigate={handleNavigate} />
          <main ref={mainRef} className="flex-1">
            {view === 'home' && (<HomeView onNavigate={handleNavigate} />)}
            {view === 'curriculum' && <CurriculumView  onNavigate={handleNavigate} />}
            {view === 'library' && <Library />}
            {/* {view === 'practice' && <div>Practice View</div>}
            {view === 'polls' && <div>Polls View</div>} */}
            {view === 'admin' && <Admin />}
            {view === 'tests' && <TesView onNavigate={handleNavigate} />}
            {view === 'chat' && <Suspense fallback={<div>Loading Chat...</div>}><Chat onNavigate={handleNavigate} /></Suspense>}
            {view === 'leaderboard' && <Suspense fallback={<div>Loading Leaderboard...</div>}><Leaderboard /></Suspense>}
          </main>
          <Footer onNavigate={handleNavigate} />
        </>
      }
    </div>
  )
}

export default App