import { Navigate, Outlet } from "react-router";
import useStore from "../hooks/useStore";
import { ProtectedRouteINterface } from "../types";
import { root } from "../routes";

export default function ProtectedRoutes({ children }: ProtectedRouteINterface) {
  const { isAuthenticated } = useStore();

  if (!isAuthenticated) return <Navigate to={root} replace />;
  return children || <Outlet />;
}
