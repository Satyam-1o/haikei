import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";
import Loading from "../components/Loading";

export default function MobileWallpaperPage() {
  const { id } = useParams();
  const [wallpaper, setWallpaper] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWallpaper = async () => {
      setLoading(true);
      try {
        const docRef = doc(db, "mobileWallpaperData", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setWallpaper(docSnap.data());
        } else {
          console.warn("Wallpaper not found");
        }
      } catch (err) {
        console.error("Failed to fetch wallpaper:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchWallpaper();
  }, [id]);

  const handleDownload = async () => {
    if (!wallpaper?.imageUrl) return;
    try {
      const response = await fetch(wallpaper.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = wallpaper.title || "wallpaper";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  if (loading) return <Loading />;
  if (!wallpaper)
    return <div className="text-center mt-10">Wallpaper not found</div>;

  return (
    <div className="flex gap-5 mt-7 max-md:flex-col">
      <div className="flex flex-3 justify-center items-center w-full">
        <img
        loading="lazy"
          src={wallpaper.imageUrl}
          alt={wallpaper.title}
          className="max-md:w-full w-[400px]"
        />
      </div>
      <div className="flex-1 flex flex-col bg-gray-50 dark:bg-[#0C0F11] items-center justify-center">
        <button
          onClick={handleDownload}
          className="px-4 py-2 m-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Download
        </button>
        <a
          href={wallpaper.imageUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="px-4 py-2 m-2 bg-red-500 text-white rounded hover:bg-red-600">
            Open Image
          </button>
        </a>
      </div>
    </div>
  );
}
