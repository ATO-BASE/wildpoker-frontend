
import { Outlet, useLocation } from "react-router-dom";
import Header from "@/components/Header";

const SharedLayout = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className={`relative ${isHomePage ? 'h-screen' : 'min-h-screen flex flex-col'}`}>
      <Header />
      <main className={`${isHomePage ? 'absolute inset-0' : 'flex-1 container pt-24 pb-12'}`}>
        <Outlet />
      </main>
    </div>
  );
};

export default SharedLayout;
