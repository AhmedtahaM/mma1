import React from 'react';

const competitions = [
  { id: 1, title: "MMA Championship", desc: "Join our upcoming championship", date: "Dec 2025" },
  { id: 2, title: "Boxing Tournament", desc: "Professional boxing event", date: "Jan 2026" },
  { id: 3, title: "Kickboxing Match", desc: "Elite kickboxing competition", date: "Feb 2026" },
];

export default function Competitions() {
  const isAuthenticated = Boolean(localStorage.getItem('auth_token'));

  const handleRegister = (comp) => {
    // replace with real registration flow
    alert(`Registering for ${comp.title}`);
  };

  return (
    <main className="min-h-screen pt-20 w-full bg-gray-100">
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Current Competitions</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competitions.map((comp) => (
            <div key={comp.id} className="bg-white rounded-lg shadow p-5">
              <h3 className="text-xl font-semibold mb-2">{comp.title}</h3>
              <p className="text-gray-600 mb-3">{comp.desc}</p>
              <p className="text-sm text-gray-500 mb-4">Date: {comp.date}</p>

              {isAuthenticated ? (
                <button
                  onClick={() => handleRegister(comp)}
                  className="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-500"
                >
                  Register
                </button>
              ) : (
                <p className="text-sm text-gray-500">Log in to register</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}