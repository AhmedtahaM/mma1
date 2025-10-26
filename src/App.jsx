import './App.css'

import { createBrowserRouter, RouterProvider } from "react-router-dom"

import Home from './Pages/Home';
import Navbar from './pages/componant/layout/navbar';

function App() {
  
let x= createBrowserRouter(
[
  { path: '', element: <Navbar />, children:[
    {index: true ,element: 
      <Home/>

    }

  ]}
]
 )

  return (
    



  <RouterProvider router={x}>

 </RouterProvider>




  )
}

export default App
