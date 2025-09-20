import { useState } from "react";
import { db } from "./firebase";
import { addDoc, collection } from "firebase/firestore";

export default function UploadMultiple() {
  const [wallpapers, setWallpapers] = useState([
    { title: "", description: "", imageUrl: "", thumbnailUrl: "" },
  ]);

  const handleChange = (index, field, value) => {
    const newWallpapers = [...wallpapers];
    newWallpapers[index][field] = value;
    setWallpapers(newWallpapers);
  };

  const addNewRow = () => {
    setWallpapers([
      ...wallpapers,
      { title: "", description: "", imageUrl: "", thumbnailUrl: "" },
    ]);
  };

  const uploadAll = async () => {
    try {
      const colRef = collection(db, "mobileWallpaperData");
      for (let wp of wallpapers) {
        await addDoc(colRef, {
          ...wp,
          createdAt: new Date(),
        });
      }
      console.log("All wallpapers uploaded 🚀");
      setWallpapers([
        { title: "", description: "", imageUrl: "", thumbnailUrl: "" },
      ]);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="p-10 max-w-2xl mx-auto flex flex-col gap-6 bg-white">
      <h1 className="text-xl font-bold">Upload Multiple Wallpapers</h1>

      {wallpapers.map((wp, index) => (
        <div key={index} className="border p-4 rounded flex flex-col gap-2">
          <input
            placeholder="Title"
            value={wp.title}
            className="border p-2 rounded"
            onChange={(e) => handleChange(index, "title", e.target.value)}
          />
          <textarea
            placeholder="Description"
            value={wp.description}
            className="border p-2 rounded"
            onChange={(e) => handleChange(index, "description", e.target.value)}
          />
          <input
            placeholder="Image URL"
            value={wp.imageUrl}
            className="border p-2 rounded"
            onChange={(e) => handleChange(index, "imageUrl", e.target.value)}
          />
          <input
            placeholder="Thumbnail URL"
            value={wp.thumbnailUrl}
            className="border p-2 rounded"
            onChange={(e) =>
              handleChange(index, "thumbnailUrl", e.target.value)
            }
          />
        </div>
      ))}

      <button
        onClick={addNewRow}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        ➕ Add Another Wallpaper
      </button>

      <button
        onClick={uploadAll}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        🚀 Upload All
      </button>
    </div>
  );
}
