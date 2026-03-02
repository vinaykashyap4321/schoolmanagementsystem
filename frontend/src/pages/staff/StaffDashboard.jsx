import { useEffect, useState } from 'react';
import client from '../../api/client';

const StaffDashboard = () => {
  const [overview, setOverview] = useState({ students: [], examsCount: 0 });
  const [attendanceForm, setAttendanceForm] = useState({ studentId: '', subject: '', date: '', status: 'present' });

  useEffect(() => {
    client.get('/staff/overview').then(({ data }) => {
      setOverview(data);
      setAttendanceForm((prev) => ({ ...prev, studentId: data.students[0]?._id || '' }));
    });
  }, []);

  const submitAttendance = async (e) => {
    e.preventDefault();
    await client.post('/staff/attendance', attendanceForm);
    alert('Attendance marked');
  };

  return (
    <div className="container">
      <h2>Staff Dashboard</h2>
      <p>Assigned students: {overview.students.length} | Scheduled exams: {overview.examsCount}</p>

      <div className="card mb-3">
        <div className="card-body">
          <h5>Mark Attendance</h5>
          <form onSubmit={submitAttendance} className="row g-2">
            <div className="col-md-3">
              <select className="form-select" onChange={(e) => setAttendanceForm({ ...attendanceForm, studentId: e.target.value })}>
                {overview.students.map((s) => <option key={s._id} value={s._id}>{s.user.name}</option>)}
              </select>
            </div>
            <div className="col-md-3"><input className="form-control" placeholder="Subject" onChange={(e) => setAttendanceForm({ ...attendanceForm, subject: e.target.value })} /></div>
            <div className="col-md-3"><input className="form-control" type="date" onChange={(e) => setAttendanceForm({ ...attendanceForm, date: e.target.value })} /></div>
            <div className="col-md-2">
              <select className="form-select" onChange={(e) => setAttendanceForm({ ...attendanceForm, status: e.target.value })}>
                <option value="present">Present</option><option value="absent">Absent</option>
              </select>
            </div>
            <div className="col-md-1"><button type="submit" className="btn btn-success w-100">Save</button></div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
