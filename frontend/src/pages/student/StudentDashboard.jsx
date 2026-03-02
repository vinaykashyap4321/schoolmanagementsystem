import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { CategoryScale, Chart as ChartJS, LinearScale, BarElement } from 'chart.js';
import api from '../../api/client';
import StatCard from '../../components/StatCard';

ChartJS.register(CategoryScale, LinearScale, BarElement);

const StudentDashboard = () => {
  const [attendance, setAttendance] = useState({ percentage: 0, total: 0 });
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    api.get('/student/attendance').then(({ data }) => setAttendance(data));
    api.get('/student/marks').then(({ data }) => setMarks(data));
  }, []);

  return (
    <div>
      <h3 className="mb-3">Student Dashboard</h3>
      <div className="row">
        <StatCard label="Attendance %" value={`${attendance.percentage}%`} />
        <StatCard label="Attendance Entries" value={attendance.total} />
        <StatCard label="Subjects Graded" value={marks.length} />
      </div>
      <div className="card p-3">
        <h5>Marks Chart</h5>
        <Bar data={{ labels: marks.map((m) => m.subject), datasets: [{ label: 'Marks', data: marks.map((m) => m.marks), backgroundColor: '#3b82f6' }] }} />
      </div>
    </div>
  );
};

export default StudentDashboard;
