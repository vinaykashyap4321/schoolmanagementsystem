import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const linksByRole = {
  admin: [
    ['Dashboard', '/admin'],
    ['Students', '/admin/students'],
    ['Staff', '/admin/staff'],
    ['Exams', '/admin/exams'],
    ['Messages', '/admin/messages'],
  ],
  staff: [
    ['Dashboard', '/staff'],
    ['Attendance', '/staff/attendance'],
    ['Marks', '/staff/marks'],
    ['Exams', '/staff/exams'],
    ['Students', '/staff/students'],
    ['Messages', '/staff/messages'],
  ],
  student: [
    ['Dashboard', '/student'],
    ['Attendance', '/student/attendance'],
    ['Marks', '/student/marks'],
    ['Exams', '/student/exams'],
    ['Messages', '/student/messages'],
    ['Profile', '/student/profile'],
  ],
};

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const links = linksByRole[user?.role] || [];

  return (
    <div className="d-flex min-vh-100">
      <aside className="bg-dark text-white p-3" style={{ width: 240 }}>
        <h5>SMS Portal</h5>
        <p className="small text-capitalize">{user?.role}</p>
        <nav className="nav flex-column gap-1">
          {links.map(([name, to]) => (
            <Link className="nav-link text-white p-1" key={to} to={to}>
              {name}
            </Link>
          ))}
          <button className="btn btn-sm btn-outline-light mt-2" onClick={logout} type="button">
            Logout
          </button>
        </nav>
      </aside>
      <main className="container-fluid p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
