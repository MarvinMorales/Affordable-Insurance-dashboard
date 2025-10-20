import { Navigate } from "react-router";
import MMSpinner from "../../components/MMSpinner";
import useRetrieveUserData from "../../hooks/useRetrieveUserData";
import useStore from "../../hooks/useStore";
import { dashboardRoute, loginRoute } from "../../routes";
import useRequestClientList from "../../hooks/useRequestClientList";

export default function LandingPage() {
  useRetrieveUserData();
  useRequestClientList();
  const { isAuthenticated } = useStore();

  if (isAuthenticated === null)
    return (
      <section className="w-full min-h-screen flex justify-center items-center bg-neutral-100">
        <MMSpinner />
      </section>
    );

  if (isAuthenticated === false) return <Navigate replace to={loginRoute} />;

  return <Navigate replace to={dashboardRoute} />;
}
