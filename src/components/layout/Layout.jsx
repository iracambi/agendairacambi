import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import FAB from "./FAB";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-background dark:bg-dark-background/30 backdrop-blur-sm">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-margin py-8 pb-4 flex flex-col">
        <Outlet />
        <FAB />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}