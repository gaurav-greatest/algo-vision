import { Link, NavLink } from 'react-router-dom';
import { useAppDispatch, useAuth } from '../../hooks/useAuth';
import { logout } from '../../redux/slices/authSlice';

export default function Navbar() {
  const { user } = useAuth();
  const dispatch = useAppDispatch();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition ${isActive ? 'text-brand-400' : 'text-slate-400 hover:text-slate-200'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm">AV</span>
          AlgoVision
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/algorithms" className={linkClass}>Algorithms</NavLink>
          <NavLink to="/compare" className={linkClass}>Compare</NavLink>
          <NavLink to="/community" className={linkClass}>Community</NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
              <NavLink to="/history" className={linkClass}>History</NavLink>
              <NavLink to="/playground" className={linkClass}>Playground</NavLink>
            </>
          )}
          {user?.role === 'admin' && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/profile" className="text-sm text-slate-300 hover:text-white">{user.name}</Link>
              <button type="button" onClick={() => dispatch(logout())} className="btn-secondary text-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-sm">Login</Link>
              <Link to="/register" className="btn-primary text-sm">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
