import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import LandingPage from "../pages/LandingPage/LandingPage";
import Login from "../pages/auth/Login/Login";
import ErrorPage from "../pages/Error/Error";
import RedirectHome from "../pages/RedirectHome/RedirectHome";
import Register from "../pages/auth/Register/Register";
import WorkSpace from "./../layout/WorkSpace/WorkSpace";
import Account from "../pages/Account/Account";
import PayPage from "../pages/Pay/Pay";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RedirectHome />,
  },

  {
    path: "/:lng",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "*", element: <ErrorPage /> },
      { path: "register", element: <Register /> },
      { index: true, element: <LandingPage /> },
      { path: "login", element: <Login /> },
      { path: "workspace", element: <WorkSpace /> },
      { path: "account", element: <Account /> },
      { path: "pay", element: <PayPage/> },
    ],
  },
]);
