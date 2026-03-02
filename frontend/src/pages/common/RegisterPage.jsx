import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import client from '../../api/client';
import { useAuth } from '../../context/AuthContext';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    className: '',
    section: '',
    rollNumber: '',
    phone: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data } = await client.post('/auth/register', form);
    login(data);
    navigate(`/${data.user.role}`);
  };

  return (
    <div className="container col-md-6">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="form-control mb-2" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="form-control mb-2" placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="form-select mb-2" onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="student">Student</option>
          <option value="staff">Staff</option>
        </select>
        {form.role === 'student' && (
          <>
            <input className="form-control mb-2" placeholder="Class" onChange={(e) => setForm({ ...form, className: e.target.value })} />
            <input className="form-control mb-2" placeholder="Section" onChange={(e) => setForm({ ...form, section: e.target.value })} />
            <input className="form-control mb-2" placeholder="Roll Number" onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} />
            <input className="form-control mb-2" placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </>
        )}
        <button type="submit" className="btn btn-success">Create account</button>
        <Link to="/login" className="btn btn-link">Already have an account?</Link>
      </form>
    </div>
  );
};

export default RegisterPage;
