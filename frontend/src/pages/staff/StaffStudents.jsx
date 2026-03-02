import { useEffect, useState } from 'react';
import api from '../../api/client';

const StaffStudents = () => {
  const [data, setData] = useState({ subject: '', students: [] });

  useEffect(() => {
    api.get('/staff/students').then(({ data: d }) => setData(d));
  }, []);

  return (
    <div>
      <h4>Assigned Students ({data.subject})</h4>
      <ul className="list-group">{data.students.map((s) => <li className="list-group-item" key={s._id}>{s.user?.name} - {s.class} {s.section}</li>)}</ul>
    </div>
  );
};

export default StaffStudents;
