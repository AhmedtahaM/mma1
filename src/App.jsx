import './App.css'
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom"
import Home from './pages/Home';
import Navbar from './pages/componant/layout/navbar';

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
        {
          index: true,
          element: <Home />
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App;
