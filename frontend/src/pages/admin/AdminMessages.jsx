import { useState } from 'react';
import api from '../../api/client';

const AdminMessages = () => {
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/admin/announcements', { message });
    setMessage('');
    setDone(true);
  };

  return (
    <div>
      <h4>Send Announcement</h4>
      <form onSubmit={submit}>
        <textarea className="form-control mb-2" rows="4" value={message} onChange={(e) => setMessage(e.target.value)} required />
        <button className="btn btn-warning">Broadcast</button>
      </form>
      {done ? <p className="text-success mt-2">Announcement sent.</p> : null}
    </div>
  );
};

export default AdminMessages;
