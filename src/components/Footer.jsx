import { Link } from "react-router";

export default function Footer() {
  return (
    <div className="h-70 bg-black text-white dark:text-gray-500 p-10 ">
    <div className="flex flex-row-3">
      <div className="flex-1 flex flex-col gap-1">
        <div
          className="my-2 font-bold text-2xl"
          style={{ fontFamily: "poppins" }}
        >
          Socials
        </div>
        <a>Instagram</a>
        <a href="https://x.com/satyam_o_" target="_blank">Twitter</a>
        <a href="https://github.com/Satyam-1o">Github</a>
      </div>
      <div className="flex-1 flex flex-col gap-1">
        <div
          className="my-2 font-bold text-2xl"
          style={{ fontFamily: "poppins" }}
        >
          Link
        </div>
        <Link to="/">Home</Link>
        <Link to="wallpapers">Wallpapers</Link>
        <Link to="/">Contact</Link>
      </div>
      <div className="flex-3 text-5xl max-md:hidden flex justify-center items-center">
        Haikei [ 背景 ]
      </div>
    </div>
      <div className="mt-5">Made with ❤️ by Satyam <br /> All images remain property of their original owners.</div>
      </div>
  );
}
