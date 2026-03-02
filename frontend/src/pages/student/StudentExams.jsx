import { useEffect, useState } from 'react';
import api from '../../api/client';

const StudentExams = () => {
  const [exams, setExams] = useState([]);

  useEffect(() => {
    api.get('/student/exams').then(({ data }) => setExams(data));
  }, []);

  return (
    <div>
      <h4>Exam Schedule</h4>
      <ul className="list-group">{exams.map((e) => <li className="list-group-item" key={e._id}>{e.subject} - {new Date(e.examDate).toLocaleDateString()} ({e.class})</li>)}</ul>
    </div>
  );
};

export default StudentExams;
