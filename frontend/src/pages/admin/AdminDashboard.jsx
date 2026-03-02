import { useEffect, useState } from 'react';
import client from '../../api/client';

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState({ students: 0, staff: 0, exams: 0 });
  const [announcement, setAnnouncement] = useState('');
  const [users, setUsers] = useState([]);

  const load = async () => {
    const [a, u] = await Promise.all([client.get('/admin/analytics'), client.get('/admin/users')]);
    setAnalytics(a.data);
    setUsers(u.data);
  };

  useEffect(() => {
    load();
  }, []);

  const sendAnnouncement = async () => {
    await client.post('/admin/announcements', { message: announcement });
    setAnnouncement('');
    alert('Announcement sent');
  };

  return (
    <div className="container">
      <h2 className="mb-3">Admin Dashboard</h2>
      <div className="row g-3 mb-4">
        {Object.entries(analytics).map(([key, value]) => (
          <div className="col-md-4" key={key}><div className="card stat-card"><div className="card-body"><h5>{key}</h5><h3>{value}</h3></div></div></div>
        ))}
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5>Send Announcement</h5>
          <textarea className="form-control mb-2" value={announcement} onChange={(e) => setAnnouncement(e.target.value)} />
          <button type="button" className="btn btn-primary" onClick={sendAnnouncement}>Send</button>
        </div>
      </div>

      <h5>All Users</h5>
      <table className="table table-striped">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>{users.map((u) => <tr key={u._id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}</tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
