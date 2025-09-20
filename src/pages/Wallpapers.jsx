import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router";
import Tabs from "../components/Tabs";
import Loading from "../components/Loading";

export default function Wallpaper() {
  const [wallpapers, setWallpapers] = useState([]);
  const [visible, setVisible] = useState(10);

  useEffect(() => {
    const fetchWallpapers = async () => {
      const snapshot = await getDocs(collection(db, "wallpaperData"));
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setWallpapers(items);
    };
    fetchWallpapers();
  }, []);

  if (wallpapers.length === 0) return <Loading />;

  return (
    <div>
      <div className="flex justify-center items-center m-10 max-md:m-5">
        <Tabs />
      </div>
      <div className="grid grid-cols-2 max-md:grid-cols-1 gap-3 p-2 justify-center items-center">
        {wallpapers.slice(0, visible).map((wp) => (
          <Link key={wp.id} to={`/wallpaper/${wp.id}`} target="_blank">
            <img
              src={wp.thumbnailUrl}
              alt={wp.title}
              className="border-2 transition-transform duration-200 hover:scale-103"
            />
          </Link>
        ))}
      </div>

      {visible < wallpapers.length && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setVisible((prev) => prev + 10)}
            className="px-6 py-2 bg-black font-bold text-white rounded-full hover:bg-red-500 transition"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
