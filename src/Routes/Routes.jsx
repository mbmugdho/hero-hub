import React from 'react';
import { createBrowserRouter } from 'react-router-dom'; 
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage'
import Home from '../Pages/Home/Home'
import Allapps from '../Pages/AllApps/Allapps';
import MyInstallation from '../Pages/MyInstallation/MyInstallation';
import AppDetails from '../Pages/AppDetails/AppDetails';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />, 
    errorElement:<ErrorPage></ErrorPage>,
    children:[
      {
        index:true,
        loader: () => fetch('/appData.json').then(res => res.json()),
        element:<Home></Home>,
      },
      {
        path:'apps',
        loader: () => fetch('/appData.json').then(res => res.json()),
        element:<Allapps></Allapps>
      },
      {
        path:'installation',
        element:<MyInstallation></MyInstallation>
      },
      {
        path:'app/:id',
        loader: () => fetch('/appData.json').then(res => res.json()),
        element:<AppDetails></AppDetails>
      }
    ]
  },
]);

export default router;

