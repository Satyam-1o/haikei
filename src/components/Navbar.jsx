import { Link } from "react-router";

export default function Navbar() {
  return (
    <div>
      <header className="w-full pt-2 pb-5">
        <nav className="w-full flex items-center gap-10 justify-between">
          <a
            className="font-bold hover:text-black transition uppercase text-red-500 text-lg max-md:text-[13px] tracking-widest border-3 p-1"
            href="/"
          >
            Haikei 背景
          </a>
          <div className="flex items-center gap-7 text-lg font-bold text-black max-md:text-[15px]">
            <Link to="/" className="hover:text-red-600 transition">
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
