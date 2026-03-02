import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div className="container">
        <Link className="navbar-brand" to="/">SchoolMS</Link>
        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {user?.role === 'admin' && <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>}
            {user?.role === 'staff' && <li className="nav-item"><Link className="nav-link" to="/staff">Staff</Link></li>}
            {user?.role === 'student' && <li className="nav-item"><Link className="nav-link" to="/student">Student</Link></li>}
          </ul>
          {user && (
            <button type="button" className="btn btn-light btn-sm" onClick={logout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
