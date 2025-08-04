import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import DashBoard from './pages/DashBoard';
import AdminLyout from './layout/AdminLyout';
import AdminHomePage from './pages/AdminHomePage';
import AdminContactPage from './pages/AdminContactPage';
import AdminAboutPage from './pages/AdminAboutPage';
import UserLayout from './layout/UserLayout';
import UserHomePage from './pages/UserHomePage';
import UserContactPage from './pages/UserContactPage';
import UserAboutPage from './pages/UserAboutPage';






const router = createBrowserRouter([
  {
    path: "/",
    element: <DashBoard/>
  },
  {
    path:"/admin",
    element:<AdminLyout/>,
    children:[
      {path:"adminhomepage", element:<AdminHomePage/> },
      {path:"admincontact", element:<AdminContactPage/>},
      {path:"adminabout", element:<AdminAboutPage/>}
    ]
  },
  {
    path:"/user",
    element:< UserLayout/>,
    children:[
      {path:"userhomepage", element:<UserHomePage/> },
      {path:"usercontact", element:<UserContactPage/>},
      {path:"userabout", element:<UserAboutPage/>}
    ]
  },
  
]);

createRoot(document.getElementById('root')).render(

  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
