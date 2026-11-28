import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { VehiculosPage } from "./pages/VehiculosPage";
import { AccesoriosPage } from "./pages/AccesoriosPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />
    },
    {
        path: "/vehiculos",
        element: <VehiculosPage />
    },
    {
        path: "/accesorios",
        element: <AccesoriosPage />
    }
])