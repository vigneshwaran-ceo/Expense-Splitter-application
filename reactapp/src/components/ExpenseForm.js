import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:8080/groups';

function ExpenseForm() {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [payer, setPayer] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchGroup();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId]);

  const fetchGroup = async () => {
    try {
      const res = await axios.get(`${API_BASE}/${groupId}`);
      setGroup(res.data);
      if (res.data.members && res.data.members.length > 0) {
        setPayer(res.data.members[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addExpense = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await axios.post(`${API_BASE}/${groupId}/expenses`, {
        description,
        amount: parseFloat(amount),
        payer,
        date
      });
      navigate(`/groups/${groupId}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add expense');
    }
  };

  if (!group) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }} className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 className="card-title" style={{ margin: 0, border: 'none' }}>Add Expense</h2>
        <button className="btn btn-secondary" onClick={() => navigate(`/groups/${groupId}`)}>Back</button>
      </div>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <form onSubmit={addExpense}>
        <div className="form-group">
          <label className="form-label">Description</label>
          <input 
            type="text" 
            className="form-control"
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Amount</label>
          <input 
            type="number" 
            step="0.01"
            min="0.01"
            className="form-control"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Payer</label>
          <select 
            className="form-control"
            value={payer}
            onChange={e => setPayer(e.target.value)}
            required
          >
            {group.members.map((m, i) => (
              <option key={i} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Date</label>
          <input 
            type="date" 
            className="form-control"
            value={date}
            onChange={e => setDate(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Save Expense</button>
      </form>
    </div>
  );
}

export default ExpenseForm;
