import { useEffect, useState } from 'react';
import api from '../../api/client';

const StudentProfile = () => {
  const [student, setStudent] = useState(null);
  useEffect(() => { api.get('/student/profile').then(({ data }) => setStudent(data)); }, []);

  if (!student) return <p>Loading...</p>;

  return (
    <div className="card p-3" style={{ maxWidth: 500 }}>
      <h4>Profile</h4>
      <p><strong>Name:</strong> {student.user?.name}</p>
      <p><strong>Email:</strong> {student.user?.email}</p>
      <p><strong>Class:</strong> {student.class}</p>
      <p><strong>Section:</strong> {student.section}</p>
      <p><strong>Roll #:</strong> {student.rollNumber}</p>
      <p><strong>Phone:</strong> {student.phone}</p>
    </div>
  );
};

export default StudentProfile;
