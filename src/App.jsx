import Navbar from "./components/Navbar";
import { Outlet } from "react-router";
import Footer from "./components/Footer";
import { Analytics } from "@vercel/analytics/next"

export default function App() {
  return (
    <>
    <div className="h-full w-full mx-auto max-w-[80rem] p-6 pt-3">
      <Navbar />
      <Outlet />
    </div>
    <div>
      <Footer />
      <Analytics />
    </div>
    </>
  );
}
