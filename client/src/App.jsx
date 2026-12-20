import Navbar from './components/Navbar'
import { useState, useRef } from 'react';
import { lazy, Suspense } from 'react';
const HomeView = lazy(() => import('./components/HomeView')); // Lazy load HomeView component
const Auth = lazy(()=> import('./pages/Auth')); // Lazy load Auth page

const Valid_Views = [
  'home',
  'curriculum',
  'library',
  'practice',
  'polls',
  'tests',
  'leaderboard',
  'admin',
  'auth'
];

// setting initial view based on URL parameter, defaulting to 'home' if not present or invalid

function getInitialView() {
  const param = new URLSearchParams(window.location.search).get('view');
  if (param && Valid_Views.includes(param)) {
    return param;
  }
  return 'home';
}

const App = () => {
  const [view, setView] = useState(getInitialView);
  const mainRef = useRef(null); // Ref for the main content area to enable scrolling to top on navigation

  // handle navigation and update URL without reloading the page

  const handleNavigate = (newView) => {
    if (newView === 'admin' && role !== 'admin') {
      alert('You do not have permission to access the admin view.');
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
            {view === 'home' && (<HomeView />)}
            {view === 'curriculum' && <div>Curriculum View</div>}
            {view === 'library' && <div>Library View</div>}
            {view === 'practice' && <div>Practice View</div>}
            {view === 'polls' && <div>Polls View</div>}
            {view === 'tests' && <div>Tests View</div>}
            {view === 'leaderboard' && <div>Leaderboard View</div>}
          </main>
        </>
      }
    </div>
  )
}

export default App