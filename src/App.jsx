import './App.css';
import { createBrowserRouter, RouterProvider, Outlet, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Navbar from './pages/componant/layout/navbar.jsx';
import Competitions from './pages/Competitions.jsx';
import Courses from './pages/Courses.jsx';
import CourseDetail from './pages/CourseDetail.jsx';
import Trophies from './pages/Trophies.jsx';
import Login from './pages/Login.jsx';
import ProtectedRoute from './pages/ProtectedRoute.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <div className="min-h-screen w-full">
          <Navbar />
          <Outlet />
        </div>
      ),
      children: [
        { index: true, element: <Home /> },
        { path: 'competitions', element: <Competitions /> },
        { path: 'courses', element: <Courses /> },
        { path: 'courses/:id', element: <CourseDetail /> },
        {
          path: '/',
          element: <ProtectedRoute />,
          children: [{ path: 'trophies', element: <Trophies /> }],
        },
        { path: 'login', element: <Login /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
