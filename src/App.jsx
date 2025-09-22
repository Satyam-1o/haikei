import Navbar from "./components/Navbar";
import { Outlet } from "react-router";
import Footer from "./components/Footer";


export default function App() {
  return (
    <>
    <div className="h-full dark:text-gray-500 w-full mx-auto max-w-[80rem] p-6 max-md:p-2 pt-3">
      <Navbar />
      <Outlet />
    </div>
    <div>
      <Footer />
    </div>
    </>
  );
}
