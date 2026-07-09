import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:8080/groups';

function BalanceList({ groupId }) {
  const [balances, setBalances] = useState([]);

  useEffect(() => {
    fetchBalances();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId]);

  const fetchBalances = async () => {
    try {
      const res = await axios.get(`${API_BASE}/${groupId}/balances`);
      setBalances(res.data.balances || []);
    } catch (err) {
      console.error(err);
    }
  };

  if (balances.length === 0) return <p style={{ color: 'var(--text-muted)' }}>No balances calculated.</p>;

  return (
    <ul className="list-group">
      {balances.map((b, i) => (
        <li key={i} className="list-group-item">
          <div style={{ fontWeight: 500 }}>{b.member}</div>
          <div>
            <span className={`badge ${b.balance >= 0 ? 'badge-positive' : 'badge-negative'}`}>
              {b.balance >= 0 ? `Gets back ₹${b.balance.toFixed(2)}` : `Owes ₹${Math.abs(b.balance).toFixed(2)}`}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default BalanceList;
