import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router/dom";
import router from './router.jsx';
import { Analytics } from "@vercel/analytics/react"
import './index.css';

const root = document.getElementById("root");

createRoot(root).render(
  <>
  <RouterProvider router={router} />
  <Analytics />
  </>
);