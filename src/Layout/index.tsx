import Copyright from "@/components/footer/copyright";
import Header from "@/components/Header";
import HomePage from "@/pages/Home";
import SearchListMap from "@/pages/Explore";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <main className="">
      <Header />
      {/* <HomePage /> */}
      <Outlet />
      {/* <Copyright /> */}
    </main>
  );
};

export default Layout;
