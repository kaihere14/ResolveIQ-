import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from './assets/Components/Login.jsx';
import Admin from './assets/Components/Admin/Admin.jsx';
import User from './assets/Components/User.jsx';
import UserRegister from './assets/Components/Admin/UserRegister.jsx';
import HomeAdmin from './assets/Components/Admin/HomeAdmin.jsx';
import Offer from './assets/Components/Offer.jsx';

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
    element: <Admin />,  // parent route
    children: [
      {
        path: "home",   // -> /admin/home
        element: <HomeAdmin />,
      },
      {
        path: "user-register",   // -> /admin/user
        element: <UserRegister />,
      },
      {
        path: "offer",  // -> /admin/offer
        element: <Offer />,
      },
    ],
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
