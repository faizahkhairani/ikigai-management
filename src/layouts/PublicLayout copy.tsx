import Navbar from "@/features/public-order/components/Navbar";
import { Outlet } from "react-router-dom";

const DOTS = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ccircle cx='14' cy='14' r='1' fill='%23f6cfe0'/%3E%3C/svg%3E")`;

const PublicLayout = () => (
  <div className="min-h-screen bg-pastel-pink-soft font-body text-[15px]/[1.47] font-medium text-slate-600 scheme-light" style={{ backgroundImage: DOTS }}>
    <div className="mx-auto flex max-w-298.5 flex-col gap-7 md:gap-12 px-5 py-5 md:px-15 md:py-8">
      <Navbar/>
    <main>
      <Outlet />
    </main>
    </div>
  </div>
);

export default PublicLayout;