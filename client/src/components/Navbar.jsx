import { useState, useRef } from 'react'
import { ChevronDown, Flame, LayoutDashboard, Menu, Shield, X, Timer, ClipboardList, LogOut } from 'lucide-react'
import { useData } from '../context/Data.context.jsx'

const Navbar = ({ activeView, onNavigate }) => {
  // navigation items for the navbar, excluding 'home' and 'admin' views
  const Nav_Items = [
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'library', label: 'Library' },
    { id: 'practice', label: 'Practice' },
    { id: 'polls', label: 'Polls' },
    { id: 'leaderboard', label: 'Leaderboard' },
  ];
  const { student, setIsLoggedIn } = useData();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // handle navigation when a nav item is clicked
  const handleNav = (view) => {
    onNavigate(view);
    setMobileOpen(false); // Close mobile menu after navigation
    setMenuOpen(false); // Close dropdown menu after navigation
  };
  const handleLogout = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (res.ok) {
        setMenuOpen(false);
        setIsLoggedIn(false);
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('user');
        location.reload(); // Refresh the page to reset the state
      }
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }
  return (
    <header className='sticky top-0 z-10 w-full bg-(--color-canvas)/90 backdrop-blur-md border-b border-line'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8'>
        {/* Zone 1: Single-line Brand Wordwork */}
        <button type='button' className='font-display text-xl font-semibold tracking-tight text-ink hover:text-oxford transition-colors whitespace-nowrap shrink-0 cursor-pointer'
          onClick={() => handleNav('home')}>
          Communication Club
        </button>

        {/* Zone 2: Navigation Items */}
        <nav aria-label='Primary navigation' className='hidden lg:flex items-center gap-7 text-sm font-medium text-ink-muted'>
          {Nav_Items.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type='button'
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${isActive ? 'text-oxford font-semibold' : 'hover:text-ink'}`}
              >
                {item.label}
                {isActive && (
                  <span className='absolute left-0 right-0 -bottom-5.25 h-0.5 bg-oxford'></span>
                )}
              </button>
            );
          })}
        </nav>
        {/* Zone 3: single Primary Account button */}

        <div className='flex items-center gap-3 shrink-0'>
          {!student?.role ? (<button type='button'
            className='hidden sm:inline-flex items-center py-2 justify-center px-5 text-sm font-medium text-white bg-oxford hover:bg-oxford-hover  rounded-md transition-colors whitespace-nowrap cursor-pointer shrink-0'
            onClick={() => handleNav('auth')}>
            Sign In
          </button>) : (
            <div className='relative' ref={menuRef}>
              <button type='button' aria-expanded={menuOpen} aria-haspopup='menu'
                onClick={() => setMenuOpen(!menuOpen)}
                className='inline-flex items-center gap-2.5 px-3.5 py-2 text-sm font-medium bg-white border border-line hover:border-oxford/40 transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer'>
                {student?.role === 'admin' ? (
                  <>
                    <Shield className='w-4 h-4 text-oxford' aria-hidden='true' />
                    <span>Admin</span>
                  </>) : (
                  <>
                    <span className='font-mono-nums text-xs text-bronze inline-flex items-center gap-1'>
                      <Flame className='w-3.5 h-3.5' aria-hidden='true' />
                      {student?.streak ?? 1}
                    </span>
                    <span className='max-w-/[110px/] truncate'>{student?.username?.split(' ')[0]}</span>
                  </>
                )}
                <ChevronDown className={'w-3.5 h-3.5 text-ink-muted'} aria-hidden='true' />
              </button>

              {menuOpen && (
                <div role='menu' className='absolute right-0 mt-2 w-60 bg-white border border-line rounded-md shadow-lg py-2 z-60'>
                  {student?.role === 'student' && (
                    <div className='px-4 py-2.5 border-b border-line'>
                      <p className='text-sm font-semibold text-ink'>{student?.name}</p>
                      <p className='text-xs font-mono-nums mt-0.5 text-ink-muted'>{student.rollNo} · {student.credits} pts</p>

                    </div>
                  )}
                  {
                    student?.role === 'admin' && (
                      <button type='button' role='menuitem' onClick={() => handleNav('admin')}
                        className='w-full px-4 py-2 text-left text-sm text-ink hover:bg-surface-muted flex items-center gap-2.5 cursor-pointer'>
                        <LayoutDashboard className='w-4 h-4 text-oxford' aria-hidden='true' />
                        Admin Console
                      </button>)
                  }
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleNav('tests')}
                    className="w-full px-4 py-2 text-left text-sm text-ink hover:bg-surface-muted flex items-center gap-2.5 cursor-pointer"
                  >
                    <Timer className="w-4 h-4 text-ink-muted" aria-hidden="true" />
                    Timed Tests
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleNav('polls')}
                    className="w-full px-4 py-2 text-left text-sm text-ink hover:bg-surface-muted flex items-center gap-2.5 cursor-pointer"
                  >
                    <ClipboardList className="w-4 h-4 text-ink-muted" aria-hidden="true" />
                    Polls & Tasks
                  </button>
                  <div className="my-1 border-t border-line" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-crimson hover:bg-surface-muted flex items-center gap-2.5 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          )}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-line text-ink hover:bg-surface-muted   cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}

          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-paper px-5 py-4 space-y-1">
          {Nav_Items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer ${activeView === item.id
                ? 'bg-oxford/10 text-oxford font-semibold'
                : 'text-ink hover:bg-surface-muted'
                }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('tests')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer ${activeView === 'tests'
              ? 'bg-oxford/10 text-oxford font-semibold'
              : 'text-ink hover:bg-surface-muted'
              }`}
          >
            Timed Tests
          </button>
          {student?.role === 'admin' && (
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold text-oxford hover:bg-surface-muted cursor-pointer"
            >
              Admin Console
            </button>
          )}
          {!student?.role && (
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleNav('auth');
                }}
                className="w-full py-2.5 text-sm font-medium text-white bg-oxford hover:bg-oxford-dark rounded-md cursor-pointer"
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

export default Navbar