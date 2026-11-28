import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { ConfiguracionVehiculoPage } from "./pages/ConfiguracionVehiculoPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />
    },
    {
        path: "/configuracion-vehiculo",
        element: <ConfiguracionVehiculoPage />
    }
])