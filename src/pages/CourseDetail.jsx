import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import courses from '../data/coursesData.js';

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);
  const navigate = useNavigate();

  if (!course) {
    return (
      <main className="min-h-screen pt-20 w-full flex items-center justify-center">
        <div className="p-6">Course not found</div>
      </main>
    );
  }

  const images = Array.isArray(course.images) ? course.images : [];
  const duration = course.duration || '3 months';

  const handleRegister = () => {
    const isAuthenticated = Boolean(localStorage.getItem('auth_token'));
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/courses/${id}` } });
      return;
    }
    alert(`Registered for ${course.title}`);
  };

  return (
    <main className="min-h-screen pt-20 w-full bg-white">
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Photos partition (render only if images exist) */}
        {images.length > 0 ? (
          <div className="lg:col-span-1 space-y-3">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${course.title} ${idx + 1}`}
                className="w-full h-48 object-cover rounded"
              />
            ))}
          </div>
        ) : null}

        {/* Full description + meta */}
        <div className={images.length > 0 ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
          <p className="text-gray-700 mb-4">{course.descFull}</p>

          <div className="mb-4">
            <strong>Duration:</strong> <span>{duration}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleRegister}
              className="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-500 transition-colors"
            >
              Register
            </button>

            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}