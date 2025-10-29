import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Login(){
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleLogin = () => {
    // demo only: set token then redirect back
    localStorage.setItem('auth_token', 'demo-token');
    navigate(from, { replace: true });
  };

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="p-6 bg-white rounded shadow">
        <h1 className="mb-4">Login</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleLogin}>
          Sign in (demo)
        </button>
      </div>
    </main>
  );
}