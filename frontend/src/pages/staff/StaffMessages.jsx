import { useState } from 'react';
import api from '../../api/client';

const StaffMessages = () => {
  const [form, setForm] = useState({ receiverId: '', message: '' });

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/staff/messages', form);
    setForm({ receiverId: '', message: '' });
    alert('Message sent');
  };

  return (
    <div>
      <h4>Send Message</h4>
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Receiver User ObjectId" value={form.receiverId} onChange={(e) => setForm({ ...form, receiverId: e.target.value })} required />
        <textarea className="form-control mb-2" rows="4" placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
        <button className="btn btn-primary">Send</button>
      </form>
    </div>
  );
};

export default StaffMessages;
