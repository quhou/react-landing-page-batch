// main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import router from "./router";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
   <HelmetProvider>
    <RouterProvider router={router} />
  </HelmetProvider>
);
