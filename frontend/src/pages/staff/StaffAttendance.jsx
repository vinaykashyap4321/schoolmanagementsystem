import { useState } from 'react';
import api from '../../api/client';

const StaffAttendance = () => {
  const [form, setForm] = useState({ studentId: '', subject: '', date: '', status: 'present' });
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/staff/attendance', form);
    setMessage('Attendance saved.');
  };

  return (
    <div>
      <h4>Mark Attendance</h4>
      <form className="row g-2" onSubmit={submit}>
        <div className="col-md-3"><input className="form-control" placeholder="Student ObjectId" onChange={(e) => setForm({ ...form, studentId: e.target.value })} required /></div>
        <div className="col-md-3"><input className="form-control" placeholder="Subject" onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></div>
        <div className="col-md-3"><input className="form-control" type="date" onChange={(e) => setForm({ ...form, date: e.target.value })} required /></div>
        <div className="col-md-2"><select className="form-select" onChange={(e) => setForm({ ...form, status: e.target.value })}><option>present</option><option>absent</option></select></div>
        <div className="col-md-1"><button className="btn btn-primary">Save</button></div>
      </form>
      {message ? <p className="text-success mt-2">{message}</p> : null}
    </div>
  );
};

export default StaffAttendance;
