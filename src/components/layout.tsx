import { Outlet } from "react-router";
import LateralMenu from "./lateralMenu";
import ProtectedRoutes from "./protectedRoutes";
import TopMenu from "./topMenu";
import FooterSection from "./footer";

export default function Layout() {
  return (
    <ProtectedRoutes>
      <div className="flex h-screen flex-col bg-neutral-50">
        <TopMenu/>
        {/* Main Content */}
        <div className="flex-1 flex flex-row bg-slate-100">
          <LateralMenu/>
          <Outlet />
        </div>
        <FooterSection/>
      </div>
    </ProtectedRoutes>
  );
}
