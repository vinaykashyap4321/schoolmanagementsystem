import { useEffect, useState } from 'react';
import api from '../../api/client';
import StatCard from '../../components/StatCard';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ students: 0, staff: 0, exams: 0 });

  useEffect(() => {
    api.get('/admin/analytics').then(({ data }) => setStats(data));
  }, []);

  return (
    <>
      <h3 className="mb-3">Admin Dashboard</h3>
      <div className="row">
        <StatCard label="Students" value={stats.students} />
        <StatCard label="Staff" value={stats.staff} />
        <StatCard label="Exams" value={stats.exams} />
      </div>
    </>
  );
};

export default AdminDashboard;
