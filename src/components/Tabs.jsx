import { useState } from "react";

export default function Tabs() {
  const tabs = ["Desktop", "Mobile"];
  const [active, setActive] = useState(0);

  return (
    <div className="relative flex bg-gray-100 rounded-full p-1 w-fit">
      {/* Sliding background pill */}
      <span
        className="absolute top-1 bottom-1 left-1 w-55 max-md:w-28 bg-red-500 rounded-full transition-transform duration-300"
        style={{
          transform: `translateX(${
            active * (window.innerWidth < 768 ? 100 : 210)
          }px)`,
        }}
      ></span>

      {tabs.map((tab, idx) => (
        <button
          key={tab}
          onClick={() => setActive(idx)}
          className={`relative text-[25px] max-md:text-[15px] z-10 px-15 max-md:px-6 py-3 max-md:py-2 rounded-full font-bold transition-colors ${
            active === idx ? "text-white" : "text-black"
          }`}
          style={{ fontFamily: "poppins" }}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
