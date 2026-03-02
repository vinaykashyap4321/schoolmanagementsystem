import { useEffect, useState } from 'react';
import api from '../../api/client';

const initial = { name: '', email: '', password: '', subject: '', qualification: '' };

const AdminStaff = () => {
  const [staff, setStaff] = useState([]);
  const [form, setForm] = useState(initial);

  const load = () => api.get('/admin/staff').then(({ data }) => setStaff(data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/admin/staff', form);
    setForm(initial);
    load();
  };

  return (
    <div>
      <h4>Manage Staff</h4>
      <form className="row g-2 mb-3" onSubmit={submit}>
        {Object.keys(initial).map((key) => (
          <div className="col-md-4" key={key}><input className="form-control" placeholder={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required /></div>
        ))}
        <div className="col-12"><button className="btn btn-primary">Add Staff</button></div>
      </form>
      <ul className="list-group">
        {staff.map((m) => <li className="list-group-item" key={m._id}>{m.user?.name} - {m.subject}</li>)}
      </ul>
    </div>
  );
};

export default AdminStaff;
