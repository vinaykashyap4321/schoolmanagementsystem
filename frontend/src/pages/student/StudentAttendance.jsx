import { useEffect, useState } from 'react';
import api from '../../api/client';

const StudentAttendance = () => {
  const [data, setData] = useState({ records: [], percentage: 0, total: 0, present: 0, absent: 0 });

  useEffect(() => {
    api.get('/student/attendance').then(({ data }) => setData(data));
  }, []);

  return (
    <div>
      <h4>Attendance ({data.percentage}%)</h4>
      <p>Total: {data.total} | Present: {data.present} | Absent: {data.absent}</p>
      <ul className="list-group">{data.records.map((r) => <li className="list-group-item" key={r._id}>{r.subject} - {new Date(r.date).toLocaleDateString()} - {r.status}</li>)}</ul>
    </div>
  );
};

export default StudentAttendance;
