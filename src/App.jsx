import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginScreen from './pages/LoginScreen';
import CreateAccountScreen from './pages/CreateAccountScreen';
import ResetPasswordFlow from './pages/ResetPasswordFlow';
import DashboardScreen from './pages/DashboardScreen';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/create-account" element={<CreateAccountScreen />} />
        <Route path="/reset-password" element={<ResetPasswordFlow />} />
        <Route path="/dashboard" element={<DashboardScreen />} />
      </Routes>
    </Router>
  );
}

export default App;
