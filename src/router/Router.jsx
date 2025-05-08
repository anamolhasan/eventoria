import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Error from "../pages/Error";
import Loading from "../components/Loading";
import DynamicCard from "../components/DynamicCard";
import Register from "../pages/register/Register";
import Login from "../pages/register/Login";
import PrivateRoute from "../provider/PrivateRoute";
import Profile from "../pages/Profile";
import TermsAndConditions from "../pages/TermsAndConditions ";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import ForgetPassword from "../pages/ForgetPassword";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <Error />,
    children: [
      {
        index: true,
        Component: Home,
        hydrateFallbackElement: <Loading />,
        loader: () => fetch("/eventoria.json"),
      },
      {
        path: "dynamic/:id",
        hydrateFallbackElement: <Loading />,
        loader: () => fetch("/eventoria.json"),
        element: (
          <PrivateRoute>
            <DynamicCard />
          </PrivateRoute>
        ),
      },
      {
        path: "about",
        element: (
          <PrivateRoute>
            <About />
          </PrivateRoute>
        ),
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path:'termsAndConditions',
        Component:TermsAndConditions,
      },
      {
        path:"privacy",
        Component:PrivacyPolicy
      },
      {
        path:"forget-password",
        Component: ForgetPassword
      }
    ],
  },
  
]);
