import { Link } from "react-router";
import DarkModeButtons from "../DarkModeToggle";

export default function Navbar() {
  return (
    <div>
      <header className="w-full pt-2 pb-5 px-1">
        <nav className="w-full flex items-center justify-between">
          <a
            className="font-bold hover:text-black transition uppercase text-red-500 text-lg tracking-widest border-3 p-1"
            href="/"
          >
            Haikei 背景
          </a>
          <div className="flex items-center gap-7 text-lg font-bold text-black dark:text-gray-500 max-md:text-[15px]">

          <DarkModeButtons />
            <Link to="/" className="hover:text-red-600 transition max-md:hidden">
              Home
            </Link>
            <Link to="/wallpapers" className="hover:text-red-600 transition">
              Wallpapers
            </Link>
          </div>
        </nav>
      </header>
    </div>
  );
}
