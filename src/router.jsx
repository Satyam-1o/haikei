import { createBrowserRouter } from "react-router";
import App from "./App.jsx";
import Landing from "./pages/Landing.jsx";
import DesktopWallpapers from "./pages/DesktopWallpapers.jsx";
import MobileWallpapers from "./pages/MobileWallpapers.jsx";
import DesktopWallpaperPage from "./pages/DesktopWalpaperPage.jsx";
import MobileWallpaperPage from "./pages/MobileWallpaperPage.jsx";
import UploadDesktop from "./pages/UploadDesktop.jsx";
import UploadMobile from "./pages/UploadMobile.jsx";
import Wallpapers from "./pages/Wallpapers.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Landing }, // "/" → Landing page
      { path: "desktop-wallpapers", Component: DesktopWallpapers }, // "/desktop-wallpapers"
      { path: "mobile-wallpapers", Component: MobileWallpapers }, // "/mobile-wallpapers"
      { path: "desktopWallpaper/:id", Component: DesktopWallpaperPage },
      { path: "mobileWallpaper/:id", Component: MobileWallpaperPage },
      { path: "wallpapers", Component: Wallpapers} // "/wallpaper/:id"
    ],
  },
  {
    path: "azywxy",
    Component: UploadDesktop,
  },
  {
    path: "azywx",
    Component: UploadMobile,
  },
]);

export default router;
