import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Error from "../pages/Error";
import Login from "../pages/Login";
import SignIn from "../pages/SignIn";
import Loading from "../components/Loading";
import DynamicCard from "../components/DynamicCard";



export const router = createBrowserRouter([
    {
        path:'/',
        Component: RootLayout,
        errorElement:<Error />,
        children:[
            {
                index:true,
                Component:Home,
                hydrateFallbackElement: <Loading />,
                loader:()=> fetch('/eventoria.json')
            },
            {
                path:'dynamic/:id',
                Component: DynamicCard,
                hydrateFallbackElement: <Loading />,
                loader:()=> fetch('/eventoria.json')
            },
            {
                path:'about',
                Component: About
            }
        ],
    },
    {
        path:'login',
        Component:Login
    },
    {
        path:'signin',
        Component:SignIn
    }
])