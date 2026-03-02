import { useEffect, useState } from 'react';
import api from '../../api/client';

const AdminExams = () => {
  const [exams, setExams] = useState([]);
  const [form, setForm] = useState({ subject: '', examDate: '', class: '' });

  const load = () => api.get('/admin/exams').then(({ data }) => setExams(data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/admin/exams', form);
    setForm({ subject: '', examDate: '', class: '' });
    load();
  };

  return (
    <div>
      <h4>Manage Exams</h4>
      <form className="row g-2 mb-3" onSubmit={submit}>
        <div className="col-md-4"><input className="form-control" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></div>
        <div className="col-md-4"><input className="form-control" type="date" value={form.examDate} onChange={(e) => setForm({ ...form, examDate: e.target.value })} required /></div>
        <div className="col-md-4"><input className="form-control" placeholder="Class" value={form.class} onChange={(e) => setForm({ ...form, class: e.target.value })} required /></div>
        <div className="col-12"><button className="btn btn-primary">Create Exam</button></div>
      </form>
      <ul className="list-group">{exams.map((e) => <li className="list-group-item" key={e._id}>{e.subject} - {new Date(e.examDate).toLocaleDateString()} ({e.class})</li>)}</ul>
    </div>
  );
};

export default AdminExams;
