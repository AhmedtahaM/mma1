import React from 'react';
import { useNavigate } from 'react-router-dom';
import courses from '../data/coursesData.js';

export default function Courses() {
  const navigate = useNavigate();

  const handleRegister = (course) => {
    const isAuthenticated = Boolean(localStorage.getItem('auth_token'));
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/courses/${course.id}` } });
      return;
    }
    // Replace with real enrollment flow
    alert(`Registered for ${course.title}`);
  };

  return (
    <main className="min-h-screen pt-20 w-full bg-white">
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Our Courses</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <article
              key={course.id}
              className="bg-gray-50 rounded-lg shadow p-5 cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div onClick={() => navigate(`/courses/${course.id}`)}>
                <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{course.descFull}</p>
                <div className="text-sm text-gray-500">Duration: {course.duration}</div>
              </div>

              <div className="mt-3">
                <button
                  onClick={() => handleRegister(course)}
                  className="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-500 transition-colors"
                >
                  Register
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}