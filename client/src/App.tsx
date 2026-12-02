import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
