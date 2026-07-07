import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:8080/groups';

function GroupList() {
  const [groups, setGroups] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [members, setMembers] = useState(['', '']);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const response = await axios.get(API_BASE);
      setGroups(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleMemberChange = (index, value) => {
    const newMembers = [...members];
    newMembers[index] = value;
    setMembers(newMembers);
  };

  const addMemberField = () => {
    setMembers([...members, '']);
  };

  const removeMemberField = (index) => {
    const newMembers = [...members];
    newMembers.splice(index, 1);
    setMembers(newMembers);
  };

  const createGroup = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const validMembers = members.map(m => m.trim()).filter(m => m);
      if (validMembers.length === 0) {
        setError('At least one member is required');
        return;
      }
      const response = await axios.post(API_BASE, {
        groupName: newGroupName,
        members: validMembers
      });
      setGroups([...groups, response.data]);
      setNewGroupName('');
      setMembers(['', '']);
      setIsCreating(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create group');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="card" style={{ marginBottom: '0', padding: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827', border: 'none', padding: 0 }}>Groups</h2>
        {groups.length === 0 ? (
          <p style={{ color: '#9CA3AF', fontStyle: 'italic', textAlign: 'center', margin: '2rem 0', fontSize: '0.875rem' }}>No groups created yet.</p>
        ) : (
          <ul className="list-group">
            {groups.map(group => (
              <li 
                key={group.groupId} 
                className="list-group-item group-card"
                onClick={() => navigate(`/groups/${group.groupId}`)}
              >
                <div style={{ fontWeight: 600 }}>{group.groupName}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  {group.members?.length || 0} members
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <button 
          type="button" 
          style={{ backgroundColor: '#10B981', color: 'white', padding: '8px 16px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500' }}
          onClick={() => setIsCreating(!isCreating)}
        >
          {isCreating ? 'Cancel' : 'Create Group'}
        </button>
      </div>

      {isCreating && (
        <div style={{ backgroundColor: '#F8FAFC', padding: '24px', borderRadius: '8px', border: 'none', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)' }}>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={createGroup}>
            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label className="form-label" style={{ display: 'block', marginBottom: '8px', color: '#6B7280', fontSize: '0.875rem', fontWeight: '500' }}>Group Name</label>
              <input 
                type="text" 
                value={newGroupName}
                onChange={e => setNewGroupName(e.target.value)}
                required
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #E5E7EB', borderRadius: '4px', fontSize: '0.875rem' }}
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label className="form-label" style={{ display: 'block', marginBottom: '8px', color: '#6B7280', fontSize: '0.875rem', fontWeight: '500' }}>Members</label>
              {members.map((member, index) => (
                <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input 
                    type="text" 
                    value={member}
                    onChange={e => handleMemberChange(index, e.target.value)}
                    required
                    style={{ flex: 1, padding: '8px 12px', border: '1px solid #E5E7EB', borderRadius: '4px', fontSize: '0.875rem' }}
                  />
                  <button 
                    type="button" 
                    onClick={() => removeMemberField(index)}
                    style={{ 
                      padding: '4px 12px', 
                      backgroundColor: 'transparent', 
                      color: '#EF4444', 
                      border: '1px solid #FECACA', 
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    X
                  </button>
                </div>
              ))}
              
              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button 
                  type="button" 
                  onClick={addMemberField}
                  style={{ 
                    padding: '8px 16px', 
                    backgroundColor: 'transparent', 
                    color: '#3B82F6', 
                    border: '1px solid #BFDBFE', 
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}
                >
                  + Member
                </button>
                <button 
                  type="submit" 
                  style={{ 
                    padding: '8px 16px', 
                    backgroundColor: '#3B82F6', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}
                >
                  Add Group
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default GroupList;
