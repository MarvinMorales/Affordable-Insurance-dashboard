import { Navigate } from "react-router";
import useStore from "../../hooks/useStore";
import { dashboardRoute } from "../../routes";
import LoginForm from "./loginForm";

export default function LoginPage() {
  const { isAuthenticated } = useStore();

  if (isAuthenticated === null) return <Navigate to={dashboardRoute} replace />;

  return (
    <section>
      <LoginForm />
    </section>
  );
}
