import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import GroupList from './components/GroupList';
import GroupDetails from './components/GroupDetails';
import ExpenseForm from './components/ExpenseForm';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="header">
          <h1>Expense Splitter</h1>
          <nav className="nav-links" style={{ justifyContent: 'center' }}>
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/groups" className="nav-link">Groups</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<GroupList />} />
            <Route path="/groups" element={<GroupList />} />
            <Route path="/groups/:groupId" element={<GroupDetails />} />
            <Route path="/groups/:groupId/expenses" element={<ExpenseForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
