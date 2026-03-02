import { useEffect, useState } from 'react';
import api from '../../api/client';
import StatCard from '../../components/StatCard';

const StaffDashboard = () => {
  const [stats, setStats] = useState({ attendanceCount: 0, marksCount: 0, examsCount: 0, subject: '' });
  useEffect(() => { api.get('/staff/dashboard').then(({ data }) => setStats(data)); }, []);

  return (
    <>
      <h3 className="mb-3">Staff Dashboard - {stats.subject}</h3>
      <div className="row">
        <StatCard label="Attendance Marked" value={stats.attendanceCount} />
        <StatCard label="Marks Uploaded" value={stats.marksCount} />
        <StatCard label="Exams Scheduled" value={stats.examsCount} />
      </div>
    </>
  );
};

export default StaffDashboard;
