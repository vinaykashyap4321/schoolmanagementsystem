import { useEffect, useState } from 'react';
import api from '../../api/client';

const StudentMessages = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    api.get('/student/messages').then(({ data }) => setMessages(data));
  }, []);

  return (
    <div>
      <h4>Inbox</h4>
      <ul className="list-group">{messages.map((m) => <li className="list-group-item" key={m._id}><strong>{m.sender?.name || 'Admin Announcement'}:</strong> {m.message}</li>)}</ul>
    </div>
  );
};

export default StudentMessages;
