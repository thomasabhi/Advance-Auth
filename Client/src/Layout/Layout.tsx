import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import HeroSection from "../components/HeroSection";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
   <Header />

      {/* Main content */}
      <main className="flex-1">
        <HeroSection />
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-4 text-center">
        &copy; {new Date().getFullYear()} My Website. All rights reserved.
      </footer>
    </div>
  );
};

export default Layout;
