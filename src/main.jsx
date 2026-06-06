import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./Root/Root.jsx";
import Home from "./Pages/Home.jsx";
import NotFound from "./Pages/NotFound.jsx";
import Booking from "./Pages/Booking.jsx";
import Blogs from "./Pages/Blogs.jsx";
import ContactUs from "./Pages/ContactUs.jsx";
import LawyerDetails from "./Advocates/LawyerDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
        // loader: () => ,
        loader: async () => {
          // Eta Fetch korlam ekan theke ekta Promice Return Korbe.
          const advocatesPromice = fetch("/advocates.json");
          const successPromice = fetch("/success.json");

          // Ekan theke Response Debe.
          const [resAdvocates, resSuccess] = await Promise.all([
            advocatesPromice,
            successPromice,
          ]);

          // Ebar Json E Convert Korte hobe.
          const lawerDatas = await resAdvocates.json();
          const successDatas = await resSuccess.json();
          return { lawerDatas, successDatas };
        },
      },
      {
        path: "/mybookings",
        Component: Booking,
        loader: () => fetch("/advocates.json"),
      },
      {
        path: "/blogs",
        Component: Blogs,
      },

      {
        path: "/lawyerdetails/:id",
        Component: LawyerDetails,
        loader: () => fetch("/advocates.json"),
      },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
);
