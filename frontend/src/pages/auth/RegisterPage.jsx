import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const RegisterPage = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await register(form);
      navigate(`/${user.role}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 460 }}>
      <h2 className="mb-4">Register</h2>
      <form className="card card-body" onSubmit={onSubmit}>
        {error ? <div className="alert alert-danger">{error}</div> : null}
        <input className="form-control mb-2" placeholder="Full name" required onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="form-control mb-2" type="email" placeholder="Email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="form-control mb-2" type="password" placeholder="Password" required minLength={6} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="form-select mb-3" onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="student">Student</option>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn btn-success" disabled={loading} type="submit">{loading ? 'Loading...' : 'Create Account'}</button>
      </form>
    </div>
  );
};

export default RegisterPage;
