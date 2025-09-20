import Wallpapers from "./Wallpapers";

export default function Landing() {
  return (
    <div>
      <div className="h-full w-full mt-5 flex flex-col items-center justify-center text-center">
        <p
          className="text-[80px] font-bold max-md:text-[30px]"
          style={{ fontFamily: "poppins" }}
        >
          Discover.
          <span className="text-red-500 hover:text-red-600 transition">
            {" "}
            Wallpaper.
          </span>
          <br />
          Haikei [ 背景 ]
        </p>
        <p className="text-[25px] w-[600px] m-5 max-md:text-[15px] max-md:w-[300px]">
          Haikei makes it easy to find beautiful wallpapers and create
          incredible looking desktops.
        </p>
      </div>
      <Wallpapers />
    </div>
  );
}
