import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { CategoryScale, Chart as ChartJS, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import client from '../../api/client';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const StudentDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    client.get('/student/dashboard').then((res) => setData(res.data));
  }, []);

  if (!data) return <p className="text-center">Loading...</p>;

  const chartData = {
    labels: data.marks.map((m) => m.subject),
    datasets: [{ label: 'Marks', data: data.marks.map((m) => m.marks), backgroundColor: '#0d6efd' }]
  };

  return (
    <div className="container">
      <h2>Student Dashboard</h2>
      <p>Attendance: <strong>{data.attendancePercentage}%</strong></p>
      <div className="card mb-4"><div className="card-body"><Bar data={chartData} /></div></div>
      <h5>Exam Schedule</h5>
      <ul>{data.exams.map((e) => <li key={e._id}>{e.subject} - {new Date(e.examDate).toLocaleDateString()}</li>)}</ul>
      <h5>Messages</h5>
      <ul>{data.messages.map((m) => <li key={m._id}>{m.sender?.name || 'Admin'}: {m.message}</li>)}</ul>
    </div>
  );
};

export default StudentDashboard;
