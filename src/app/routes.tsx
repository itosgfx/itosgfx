import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Showcase } from "./components/Showcase";
import { Information } from "./components/Information";
import { Services } from "./components/Services";
import { Assets } from "./components/Assets";
import { Reviews } from "./components/Reviews";
import { Contact } from "./components/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Showcase },
      { path: "information", Component: Information },
      { path: "services", Component: Services },
      { path: "assets", Component: Assets },
      { path: "reviews", Component: Reviews },
      { path: "contact", Component: Contact },
    ],
  },
]);
