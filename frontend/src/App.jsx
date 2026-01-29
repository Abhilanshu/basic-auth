import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';

// Verification component to handle link click
const Verify = () => {
  const { verifyEmail } = useAuth();
  const [status, setStatus] = useState('Verifying...');

  // Extract token from URL manually since we haven't set up useParams in this simple component yet, 
  // or better, use window.location.pathname

  useEffect(() => {
    const token = window.location.pathname.split('/').pop();
    if (token) {
      verifyEmail(token)
        .then(res => setStatus(res.message))
        .catch(err => setStatus(err.message));
    }
  }, [verifyEmail]);

  return (
    <div className="container text-center">
      <h2>Email Verification</h2>
      <p>{status}</p>
      <a href="/login" className="btn mt-4">Go to Login</a>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify/:token" element={<Verify />} /> {/* Client-side route for verification */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
