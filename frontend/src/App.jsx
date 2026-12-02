import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tickets';

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');

  // Replace with token from your Login page localStorage
  const token = localStorage.getItem('token'); 

  const fetchTickets = async () => {
    if (!token) return;
    const { data } = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTickets(data);
  };

  useEffect(() => { fetchTickets(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API_URL, { title, description, priority }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTitle('');
    setDescription('');
    fetchTickets();
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>IT Support Helpdesk</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
        <input placeholder="Issue Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Describe your system issue..." value={description} onChange={(e) => setDescription(e.target.value)} required />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
        <button type="submit">Submit Ticket</button>
      </form>

      <h2>Active Tickets ({tickets.length})</h2>
      {tickets.map((t) => (
        <div key={t._id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '6px' }}>
          <h3>{t.title} <small>({t.priority} - {t.status})</small></h3>
          <p>{t.description}</p>
        </div>
      ))}
    </div>
  );
}
