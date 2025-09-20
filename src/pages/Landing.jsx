import { useState, useEffect } from "react";
import Tabs from "../components/Tabs";
import DesktopWallpapers from "./DesktopWallpapers"; // Desktop
import MobileWallpapers from "./MobileWallpapers"; // Mobile

export default function Landing() {
  const [activeTab, setActiveTab] = useState(0); // 0 = Desktop (default), 1 = Mobile

    useEffect(() => {
    if (window.innerWidth < 768) {
      setActiveTab(1); // Mobile
    } else {
      setActiveTab(0); // Desktop
    }
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div className="h-full w-full mt-5 flex flex-col items-center justify-center text-center">
        <p
          className="text-[80px] font-bold max-md:text-[30px]"
          style={{ fontFamily: "poppins" }}
        >
          Discover.
          <span className="text-red-500 hover:text-red-600 transition">
            {" "}
            Wallpaper.
          </span>
          <br />
          Haikei [ 背景 ]
        </p>
        <p className="text-[25px] w-[600px] m-5 max-md:text-[15px] max-md:w-[300px]">
          Haikei makes it easy to find beautiful wallpapers and create
          incredible looking desktops.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center items-center m-10 max-md:m-5">
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Conditional Wallpapers */}
      <div>
        {activeTab === 0 ? <DesktopWallpapers /> : <MobileWallpapers />}
      </div>
    </div>
  );
}
