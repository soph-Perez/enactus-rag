// src/main.tsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './styles/global.css';

// Import your layout and ALL page components
import Layout from './components/layouts/layout';
import HomePage from './pages/HomePage';
import DataPage from './pages/DataPage';
import SettingsPage from './pages/SettingsPage';

// Define the routes for your application
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />, 
    children: [
      {
        index: true, 
        element: <HomePage />,
      },
      {
        path: 'about', 
        element: <DataPage />,
      },
      {
        path: 'projects', 
        element: <SettingsPage />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
      <RouterProvider router={router} />
  </React.StrictMode>
);