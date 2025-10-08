import React from 'react';
import { createBrowserRouter } from 'react-router-dom'; 
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage'
import Home from '../Pages/Home/Home'
import Allapps from '../Pages/Allapps/Allapps';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />, 
    errorElement:<ErrorPage></ErrorPage>,
    children:[
      {
        index:true,
        element:<Home></Home>,
      },
      {
        path:'apps',
        element:<Allapps></Allapps>
      }
    ]
  },
]);

export default router;

