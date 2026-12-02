import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App";
import Landing from "./pages/Landing";
import Wallhaven from "./pages/Wallhaven";
import MyPicks from "./pages/MyPicks";
import WallpaperDetail from "./pages/WallpaperDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Landing /> },
      { path: "wallhaven", element: <Wallhaven /> },
      { path: "my-picks", element: <MyPicks /> },
      { path: "wallpapers/:id", element: <WallpaperDetail /> },
      { path: "wallpapers", element: <Navigate to="/wallhaven" replace /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
