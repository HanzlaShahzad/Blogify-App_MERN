import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./routes/home";
import Signin from "./routes/signin";
import Signup from "./routes/signup";
import Blog from "./routes/blog";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/user/signin",
      element: <Signin />,
    },
    {
      path: "/user/signup",
      element: <Signup />,
    },
    {
      path: "/new-blog",
      element: <Blog />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
