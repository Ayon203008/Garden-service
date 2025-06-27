import React from 'react';

import {
  createBrowserRouter,

} from "react-router";
import MainLayOut from '../MainLayOut/MainLayOut';
import Home from '../Pages/Home/Home';
import Register from '../Pages/Register/Register';
import Login from '../Pages/Login/Login';
import ExploreGarden from '../Pages/ExploreGardeners/ExploreGarden';
import MyTips from '../Pages/MyTips/MyTips';
import ShareGardenTips from '../Pages/ShareGardenTips/ShareGardenTips';
import PrivateRoute from '../Pages/PrivateRoute/PrivateRoute';

import BrowseTipsTable from '../Pages/BrowserTips/BrowserTipsTable';

import TipsDetails from '../Pages/BrowserTips/TipsDetails';
import UpdateTip from '../UpdateTip/UpdateTip';


export const router = createBrowserRouter([
  {
    path:"/",
    Component:MainLayOut,
    errorElement:<Error></Error>,
    children:[{
        index:true,
        Component:Home,
        path:'/',
        loader:()=>fetch('https://garden-server-xi.vercel.app/gardener/top')
    },
    {
        path:'/register',
        Component:Register
    },
    {
        path:'/login',
        Component:Login
    },
    {
      path:'/browsetipstable',
      Component:BrowseTipsTable
    },
    {
      path:"/explore",
      Component:ExploreGarden
    },
    {
      path:'/mytips',
      element:<PrivateRoute> <MyTips></MyTips></PrivateRoute>
    },
    {
      path:'/sharegarden',
      element:<PrivateRoute><ShareGardenTips></ShareGardenTips></PrivateRoute>
    },
    {
      path:'/tipsdetails',
      element:<PrivateRoute><TipsDetails></TipsDetails></PrivateRoute>
    },
    {
      path:'/gardentips/:id',
      element:<PrivateRoute><TipsDetails></TipsDetails></PrivateRoute>
      
    },
    {
      path:'/updateTip/:id',
      element:<PrivateRoute><UpdateTip></UpdateTip></PrivateRoute>
    }


]
  },
]);