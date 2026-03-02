import { useState } from 'react';
import api from '../../api/client';

const StaffExams = () => {
  const [form, setForm] = useState({ subject: '', examDate: '', class: '' });
  const submit = async (e) => {
    e.preventDefault();
    await api.post('/staff/exams', form);
    alert('Exam scheduled');
  };

  return (
    <div>
      <h4>Schedule Exam</h4>
      <form className="row g-2" onSubmit={submit}>
        <div className="col-md-4"><input className="form-control" placeholder="Subject" onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></div>
        <div className="col-md-4"><input className="form-control" type="date" onChange={(e) => setForm({ ...form, examDate: e.target.value })} required /></div>
        <div className="col-md-4"><input className="form-control" placeholder="Class" onChange={(e) => setForm({ ...form, class: e.target.value })} required /></div>
        <div className="col-12"><button className="btn btn-primary">Schedule</button></div>
      </form>
    </div>
  );
};

export default StaffExams;
