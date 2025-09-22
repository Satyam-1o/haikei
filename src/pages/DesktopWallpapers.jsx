import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, query, orderBy, limit, startAfter } from "firebase/firestore";
import { Link } from "react-router";
import Loading from "../components/Loading";
import Masonry from "react-masonry-css";

export default function DesktopWallpapers() {
  const [wallpapers, setWallpapers] = useState([]);
  const [visible, setVisible] = useState(10);
  const [lastDoc, setLastDoc] = useState(null); // To keep track of pagination
  const [loading, setLoading] = useState(true);

  const fetchWallpapers = async () => {
    setLoading(true);
    // Firestore query with limit and pagination
    let q;
    if (lastDoc) {
      q = query(
        collection(db, "wallpaperData"),
        orderBy("createdAt", "desc"),
        startAfter(lastDoc),
        limit(10)
      );
    } else {
      q = query(
        collection(db, "wallpaperData"),
        orderBy("createdAt", "desc"),
        limit(10)
      );
    }

    const snapshot = await getDocs(q);
    const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    setWallpapers((prev) => [...prev, ...items]);
    setLastDoc(snapshot.docs[snapshot.docs.length - 1] || lastDoc); // Update lastDoc
    setLoading(false);
  };

  useEffect(() => {
    fetchWallpapers();
  }, []);

  const breakpointColumnsObj = {
    default: 2,
    768: 1, // for max-md
  };

  if (loading && wallpapers.length === 0) return <Loading />;

  return (
    <div>
      {/* Pinterest-like masonry layout */}
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="flex w-auto gap-2 max-md:gap-1"
        columnClassName="bg-clip-padding"
      >
        {wallpapers.map((wp) => (
          <Link key={wp.id} to={`/desktopWallpaper/${wp.id}`} target="_blank">
            <img
              loading="lazy"
              src={wp.thumbnailUrl}
              alt={wp.title}
              className="mb-2 w-full rounded-lg transition-transform duration-200 hover:scale-101"
            />
          </Link>
        ))}
      </Masonry>

      {/* Load More button */}
      {lastDoc && (
        <div className="flex justify-center mt-6">
          <button
            onClick={fetchWallpapers}
            className="px-6 py-2 bg-black font-bold text-white dark:text-gray-500 rounded-full hover:bg-red-500 transition"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
