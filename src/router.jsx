import { createBrowserRouter } from "react-router";
import App from "./App.jsx";
import Landing from "./pages/Landing.jsx";
import Wallpapers from "./pages/Wallpapers.jsx";
import WallpaperPage from "./pages/WalpaperPage.jsx";
import Upload from "./pages/Upload.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Landing }, // "/" → Landing page
      { path: "wallpapers", Component: Wallpapers }, // "/wallpapers"
      { path: "wallpaper/:id", Component: WallpaperPage }, // "/wallpaper/1"
    ],
  },
  {
    path: "upload",
    Component: Upload,
  },
]);

export default router;
