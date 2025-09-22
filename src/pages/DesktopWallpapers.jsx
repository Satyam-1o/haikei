import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router";
import Loading from "../components/Loading";
import Masonry from "react-masonry-css";


export default function DesktopWallpapers() {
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

   const breakpointColumnsObj = {
    default: 2,
    768: 1, // for max-md
  };

  if (wallpapers.length === 0) return <Loading />;

  return (
    <div>
      {/* Pinterest-like masonry layout */}
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="flex w-auto gap-2 max-md:gap-1"
        columnClassName="bg-clip-padding"
      >
        {wallpapers.slice(0, visible).map((wp) => (
          <Link key={wp.id} to={`/desktopWallpaper/${wp.id}`}>
            <img
              loading="lazy"
              src={wp.thumbnailUrl}
              alt={wp.title}
              className="mb-2 w-full rounded-lg border border-gray-200 transition-transform duration-200 hover:scale-102"
            />
          </Link>
        ))}
      </Masonry>

      {/* Load More button */}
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
