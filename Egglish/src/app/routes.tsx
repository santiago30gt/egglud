import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Lessons } from "./pages/Lessons";
import { Practice } from "./pages/Practice";
import { Games } from "./pages/Games";
import { Progress } from "./pages/Progress";
import { Auth } from "./pages/Auth";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "lessons", Component: Lessons },
      { path: "practice", Component: Practice },
      { path: "games", Component: Games },
      { path: "progress", Component: Progress },
      { path: "auth", Component: Auth },
    ],
  },
]);
