
import { createBrowserRouter, Navigate, RouterProvider } from "react-router"
import Layout from './components/Layout/Layout'
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Portfolio from "./components/Portfolio/Portfolio";
import Contact from "./components/Contact/Contact";
import Notfound from "./components/Notfound/Notfound";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "", element: <Layout />, children: [
        { index: true, element: <Navigate to="/home" /> },
        { path: "/home", element: <Home /> },
        { path: "/about", element: <About /> },
        { path: "/portfolio", element: <Portfolio /> },
        { path: "/contact", element: <Contact /> },
        { path: "*", element: <Notfound /> },

      ]
    }
  ])
  console.log(router);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}
