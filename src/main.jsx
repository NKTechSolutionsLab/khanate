
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop.jsx";
import LenisProvider from "./components/LenisProvider.jsx";

import "./index.css";

import App from "./App.jsx";

// Pages
import Home from "./pages/Home.jsx";
import AboutPreview from "./components/AboutPreview.jsx";
import Focus from "./components/Focus.jsx";
import Opportunities from "./components/Opportunities.jsx";
import BridgeEurope from "./components/BridgeEurope.jsx";
import Insights from "./components/Insights.jsx";
import Private from "./components/Private.jsx";
import Legal from "./components/Leagal.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <LenisProvider>
        <ScrollToTop />
        <App />
      </LenisProvider>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <AboutPreview />,
      },
      {
        path: "focus",
        element: <Focus />,
      },
      {
        path: "opportunities",
        element: <Opportunities />,
      },
      {
        path: "bridge-europe",
        element: <BridgeEurope />,
      },
      {
        path: "insights",
        element: <Insights />,
      },
      {
        path: "private-access",
        element: <Private />,
      },
      {
        path: "legal",
        element: <Legal />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
