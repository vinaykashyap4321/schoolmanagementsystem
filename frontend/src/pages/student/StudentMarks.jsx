import { useEffect, useState } from 'react';
import api from '../../api/client';
import { generateReportCard } from '../../utils/pdf';

const StudentMarks = () => {
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    api.get('/student/marks').then(({ data }) => setMarks(data));
  }, []);

  return (
    <div>
      <h4>Marks & Results</h4>
      <button className="btn btn-outline-secondary mb-2" onClick={() => generateReportCard(marks)} type="button">Download PDF</button>
      <ul className="list-group">{marks.map((m) => <li className="list-group-item" key={m._id}>{m.subject} - {m.marks} ({m.exam?.class})</li>)}</ul>
    </div>
  );
};

export default StudentMarks;
