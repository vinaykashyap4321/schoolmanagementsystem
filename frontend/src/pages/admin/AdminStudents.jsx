import { useEffect, useState } from 'react';
import api from '../../api/client';

const initial = { name: '', email: '', password: '', className: '', section: '', rollNumber: '', phone: '' };

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initial);

  const load = () => api.get('/admin/students').then(({ data }) => setStudents(data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/admin/students', form);
    setForm(initial);
    load();
  };

  const remove = async (id) => {
    await api.delete(`/admin/students/${id}`);
    load();
  };

  return (
    <div>
      <h4>Manage Students</h4>
      <form className="row g-2 mb-3" onSubmit={submit}>
        {Object.keys(initial).map((key) => (
          <div className="col-md-3" key={key}><input className="form-control" placeholder={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required={key !== 'section'} /></div>
        ))}
        <div className="col-12"><button className="btn btn-primary">Add Student</button></div>
      </form>
      <ul className="list-group">
        {students.map((s) => <li className="list-group-item d-flex justify-content-between" key={s._id}>{s.user?.name} - {s.class} <button className="btn btn-sm btn-danger" onClick={() => remove(s._id)} type="button">Delete</button></li>)}
      </ul>
    </div>
  );
};

export default AdminStudents;
