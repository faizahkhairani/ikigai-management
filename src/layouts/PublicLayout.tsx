import Navbar from "@/features/public-order-pastel/components/Navbar";
import { Outlet } from "react-router-dom";

const PublicLayout = () => (
  <div className="ik-app min-h-screen text-[15px]/[1.47] font-medium scheme-light">
    <div className="mx-auto flex max-w-298.5 flex-col gap-6 md:gap-7 px-5 py-5 md:px-15 md:py-8">
      <Navbar/>
    <main>
      <Outlet />
    </main>
    </div>
  </div>
);

export default PublicLayout;