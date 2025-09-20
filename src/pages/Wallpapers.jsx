import Tabs from "../components/Tabs";
import DesktopWallpapers from "./DesktopWallpapers";
import MobileWallpapers from "./MobileWallpapers";
import { useState, useEffect } from "react";

export default function Wallpapers() {
  const [activeTab, setActiveTab] = useState(0);
  useEffect(() => {
    if (window.innerWidth < 768) {
      setActiveTab(1); // Mobile
    } else {
      setActiveTab(0); // Desktop
    }
  }, []);
  return (
    <div>
      <div className="flex justify-center items-center m-10 max-md:m-5 ">
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      <div>
        {activeTab === 0 ? <DesktopWallpapers /> : <MobileWallpapers />}
      </div>
    </div>
  );
}
