import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./layout/Root";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import AuthProvider from "./context/AuthContext/AuthProvider";
import PrivateRoutes from "./Routes/PrivateRoutes";
import ForgetPassword from "./components/ForgetPassword/ForgetPassword";
import MyProfile from "./components/My Profile/MyProfile";
import SkillDetails from "./components/SkillDetails/SkillDetails";
import Errorpage from "./components/ErrorPage/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,

    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/skills/:id",
        element: (
          <PrivateRoutes>
            <SkillDetails />
          </PrivateRoutes>
        ),
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "/forgot-password",
        element: <ForgetPassword />,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "myprofile",
        element: (
          <PrivateRoutes>
            <MyProfile />
          </PrivateRoutes>
        ),
      },
    ],
  },
  {
    path: "*",
    Component: Errorpage,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>
);
