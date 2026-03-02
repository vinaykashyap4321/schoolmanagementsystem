import { useState } from 'react';
import api from '../../api/client';

const StaffMarks = () => {
  const [form, setForm] = useState({ studentId: '', subject: '', marks: '', examId: '' });

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/staff/marks', { ...form, marks: Number(form.marks) });
    alert('Marks uploaded');
  };

  return (
    <div>
      <h4>Upload Marks</h4>
      <form className="row g-2" onSubmit={submit}>
        {['studentId', 'subject', 'marks', 'examId'].map((k) => (
          <div className="col-md-3" key={k}><input className="form-control" placeholder={k} onChange={(e) => setForm({ ...form, [k]: e.target.value })} required /></div>
        ))}
        <div className="col-12"><button className="btn btn-primary">Submit</button></div>
      </form>
    </div>
  );
};

export default StaffMarks;
