import { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  startAfter,
} from "firebase/firestore";
import { Link } from "react-router";
import Loading from "../components/Loading";
import Masonry from "react-masonry-css";

export default function MobileWallpapers() {
  const [wallpapers, setWallpapers] = useState([]);
  const [lastDoc, setLastDoc] = useState(null);
  const [loading, setLoading] = useState(false); // start as false
  const [hasMore, setHasMore] = useState(true); // track if more items exist

  const fetchWallpapers = async () => {
    if (loading || !hasMore) return; // prevent duplicate fetches
    setLoading(true);

    try {
      let q = query(
        collection(db, "mobileWallpaperData"),
        orderBy("createdAt", "desc"),
        limit(20)
      );

      if (lastDoc) q = query(q, startAfter(lastDoc));

      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setHasMore(false); // no more wallpapers
        return;
      }

      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setWallpapers((prev) => [...prev, ...items]);
      setLastDoc(snapshot.docs[snapshot.docs.length - 1]);
    } catch (error) {
      console.error("Failed to fetch wallpapers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWallpapers();
  }, []);

  const breakpointColumnsObj = {
    default: 4,
    768: 2,
  };

  if (loading && wallpapers.length === 0) return <Loading />;

  return (
    <div>
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="flex w-auto gap-2 max-md:gap-1"
        columnClassName="bg-clip-padding"
      >
        {wallpapers.map((wp) => (
          <Link key={wp.id} to={`/mobileWallpaper/${wp.id}`} target="_blank">
            <img
              loading="lazy"
              src={wp.thumbnailUrl}
              alt={wp.title}
              className="mb-2 max-md:mb-1 w-full rounded-lg transition-transform duration-200 hover:scale-101"
            />
          </Link>
        ))}
      </Masonry>

      {/* Load More button */}
      {hasMore && (
        <div className="flex justify-center mt-6">
          <button
            onClick={fetchWallpapers}
            disabled={loading}
            className="px-6 py-2 bg-black font-bold text-white dark:text-gray-500 rounded-full hover:bg-red-500 transition disabled:opacity-50"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}
