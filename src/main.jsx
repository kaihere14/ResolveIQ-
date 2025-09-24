import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from './assets/Components/Login.jsx';
import Admin from './assets/Components/admin.jsx';
import User from './assets/Components/User.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: "/login",
    element: <Login/>,
  },
  {
    path: "/admin",
    element: <Admin/>,
  },
  {
    path: "/user",
    element: <User/>,
  },

]);



createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} >
  <App />
</RouterProvider>
)
