import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/layout";
import { dashboardRoute, loginRoute, root } from "./routes";
import DashboardPage from "../src/containers/dashboardPage";
import LandingPage from "../src/containers/landingPage";
import LoginPage from "../src/containers/loginPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={root} element={<LandingPage />} />
        <Route path={loginRoute} element={<LoginPage />} />

        <Route path={root} element={<Layout />}>
          <Route path={dashboardRoute} element={<DashboardPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
