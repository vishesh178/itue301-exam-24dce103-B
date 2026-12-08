import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, user, role, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={token ? '/my-appointments' : '/'} className="brand">
          MediSlot
        </Link>

        <nav className="nav-links">
          {!token && (
            <Link to="/" className={pathname === '/' ? 'active' : ''}>
              Login
            </Link>
          )}
          {token && (
            <>
              <Link to="/book" className={pathname === '/book' ? 'active' : ''}>
                Book Appointment
              </Link>
              <Link
                to="/my-appointments"
                className={pathname === '/my-appointments' ? 'active' : ''}
              >
                My Appointments
              </Link>
              {role === 'doctor' && (
                <Link to="/doctor" className={pathname === '/doctor' ? 'active' : ''}>
                  Doctor Panel
                </Link>
              )}
            </>
          )}
        </nav>

        {token && (
          <div className="nav-user">
            <span className="user-badge">
              {user?.name || 'User'} ({role})
            </span>
            <button type="button" className="btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
