import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { VehiculosPage } from "./pages/VehiculosPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />
    },
    {
        path: "/vehiculos",
        element: <VehiculosPage />
    }
])