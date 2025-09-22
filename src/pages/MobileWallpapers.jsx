import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router";
import Loading from "../components/Loading";
import Masonry from "react-masonry-css";

export default function MobileWallpapers() {
  const [wallpapers, setWallpapers] = useState([]);
  const [visible, setVisible] = useState(20);

  useEffect(() => {
    const fetchWallpapers = async () => {
      const snapshot = await getDocs(collection(db, "mobileWallpaperData"));
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setWallpapers(items);
    };
    fetchWallpapers();
  }, []);

  const breakpointColumnsObj = {
    default: 4,
    768: 2, // for max-md
  };

  if (wallpapers.length === 0) return <Loading />;

  return (
    <div>
      {/* Masonry style */}
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="flex w-auto gap-2 max-md:gap-1"
        columnClassName="bg-clip-padding"
      >
        {wallpapers.slice(0, visible).map((wp) => (
          <Link key={wp.id} to={`/mobileWallpaper/${wp.id}`}>
            <img
              loading="lazy"
              src={wp.thumbnailUrl}
              alt={wp.title}
              className="mb-2 max-md:mb-1 w-full rounded-lg border border-gray-200 transition-transform duration-200 hover:scale-101"
            />
          </Link>
        ))}
      </Masonry>

      {visible < wallpapers.length && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setVisible((prev) => prev + 20)}
            className="px-6 py-2 bg-black font-bold text-white rounded-full hover:bg-red-500 transition"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
