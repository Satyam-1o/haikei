// src/components/Loading.jsx
export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-full py-20">
      {/* Animated spinner */}
      <div className="w-16 h-16 border-5 border-red-500 border-t-transparent rounded-full animate-spin"></div>

      {/* Loading text */}
      <p className="mt-4 text-black dark:text-gray-500 text-lg font-bold">Wallpapers Loading...</p>
    </div>
  );
}
