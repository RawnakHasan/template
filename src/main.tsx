import { createRoot } from "react-dom/client";
import "./index.css";
import { ThemeProvider } from "@/providers/ThemeProvider.tsx";
import { RouterProvider } from "react-router";
import { router } from "@/router/routes.tsx";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
    <RouterProvider router={router} />
  </ThemeProvider>
);
