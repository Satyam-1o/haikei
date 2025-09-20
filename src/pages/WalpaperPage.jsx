import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";
import Loading from "../components/Loading";

export default function WallpaperPage() {
  const { id } = useParams();
  const [wallpaper, setWallpaper] = useState(null);

  useEffect(() => {
    const fetchWallpaper = async () => {
      const docRef = doc(db, "wallpaperData", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setWallpaper(docSnap.data());
      }
    };
    fetchWallpaper();
  }, [id]);

  const handleDownload = () => {
    fetch(wallpaper.imageUrl, { mode: "cors" })
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = wallpaper.title;
        a.click();
        window.URL.revokeObjectURL(url);
      })
      .catch((err) => console.error("Download failed:", err));
  };

  if (!wallpaper) return <Loading />;

  return (
    <div className="flex gap-5 mt-5 max-md:flex-col">
      <div>
        <img
          src={wallpaper.imageUrl}
          alt={wallpaper.title}
          className="mx-auto max-w-[1000px] max-md:w-full"
        />
      </div>
      <div className="flex flex-col w-full bg-gray-50 items-center">
        <h1
          className="text-4xl text-red-500 font-bold my-2 uppercase border-2 p-1 text-center"
          style={{ fontFamily: "poppins" }}
        >
          {wallpaper.title}
        </h1>
        <p className="m-4 text-black border-2 p-1">
          {wallpaper.description} Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Cupiditate voluptas quod optio quia numquam minima
          sunt minus est eaque rerum.
        </p>
        <div>
          <button
            onClick={handleDownload}
            className="px-4 py-2 m-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Download
          </button>
        </div>
        <div>
          <a
            href={wallpaper.imageUrl}
            download={wallpaper.title}
            target="_blank"
          >
            <button className="px-4 py-2 m-2 bg-red-500 text-white rounded hover:bg-red-600">
              Open Image
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
