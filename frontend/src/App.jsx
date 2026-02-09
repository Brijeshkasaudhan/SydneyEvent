import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public view: Lists Sydney events [cite: 4, 30] */}
        <Route path="/" element={<Home />} />
        
        {/* Auth view: Google OAuth login [cite: 46] */}
        <Route path="/login" element={<Login />} />
        
        {/* Admin view: Dashboard with filters and preview [cite: 44, 49] */}
        <Route path="/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;