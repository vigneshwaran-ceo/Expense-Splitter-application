import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import BalanceList from './BalanceList';

const API_BASE = 'http://localhost:8080/groups';

function GroupDetails() {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [newMember, setNewMember] = useState('');
  const [memberError, setMemberError] = useState(null);

  useEffect(() => {
    fetchGroup();
    fetchExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId]);

  const fetchGroup = async () => {
    try {
      const res = await axios.get(`${API_BASE}/${groupId}`);
      setGroup(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(`${API_BASE}/${groupId}/expenses`);
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addMember = async (e) => {
    e.preventDefault();
    setMemberError(null);
    if (!newMember.trim()) return;
    try {
      const res = await axios.post(`${API_BASE}/${groupId}/members`, {
        memberName: newMember.trim()
      });
      setGroup(res.data);
      setNewMember('');
    } catch (err) {
      setMemberError(err.response?.data?.error || 'Failed to add member');
    }
  };

  if (!group) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>{group.groupName}</h2>
        <button className="btn btn-primary" onClick={() => navigate(`/groups/${groupId}/expenses`)}>
          Add Expense
        </button>
      </div>

      <div className="grid grid-cols-2">
        <div className="card">
          <h3 className="card-title">Members</h3>
          <ul className="list-group" style={{ marginBottom: '1rem' }}>
            {group.members.map((m, i) => (
              <li key={i} className="list-group-item">{m}</li>
            ))}
          </ul>
          
          <form onSubmit={addMember} style={{ display: 'flex', gap: '0.5rem' }}>
            <input 
              type="text" 
              className="form-control"
              value={newMember}
              onChange={e => setNewMember(e.target.value)}
              placeholder="New Member Name"
              required
            />
            <button type="submit" className="btn btn-secondary">Add</button>
          </form>
          {memberError && <div className="alert alert-danger" style={{ marginTop: '1rem' }}>{memberError}</div>}
        </div>

        <div className="card">
          <h3 className="card-title">Balances</h3>
          <BalanceList groupId={groupId} />
        </div>
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3 className="card-title">Expenses</h3>
        {expenses.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No expenses yet.</p>
        ) : (
          <ul className="list-group">
            {expenses.map(exp => (
              <li key={exp.expenseId} className="list-group-item">
                <div>
                  <strong>{exp.description}</strong>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    Paid by {exp.payer} on {exp.date}
                  </div>
                </div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                  ₹{exp.amount.toFixed(2)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default GroupDetails;
