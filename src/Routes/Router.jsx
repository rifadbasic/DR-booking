import { createBrowserRouter } from "react-router";
import Blogs from "../component/Blogs/Blogs";
import Bookings from "../component/Bookings/Bookings";
import Contact from "../component/Contact/Contact";
import Header from "../component/Header/Header";
import MainLayouts from "../Layouts/MainLayouts";
import LawyerDetails from "../component/Lawyer/LawyerDetails";


const router = createBrowserRouter([
    {
      path: "/",
      Component: MainLayouts,
      errorElement: <h1>404</h1>,
      children: [
        {
          path: "/home",
          element: <Header></Header>,
          hydrateFallbackElement: <div className="w-full items-center justify-center text-center mt-[400px]"><span className="loading loading-bars loading-xs"></span></div>,
          loader: () => fetch('../lawyer.json'),
        },
        {
          path: "/blogs",
          hydrateFallbackElement: <div className="w-full items-center justify-center text-center mt-[400px]"><span className="loading loading-bars loading-xs"></span></div>,
          loader: () => fetch('../blog.json'),
          Component: Blogs,
        },
        {
          path: "/bookings",
          Component: Bookings,
        },
        {
          path: "/contact",
          Component: Contact,
        },
        {
          path: "/lawyer-details/:id",
          hydrateFallbackElement: <div className="w-full items-center justify-center text-center mt-[400px]"><span className="loading loading-bars loading-xs"></span></div>,
          loader: () => fetch('../lawyer.json'),
          Component: LawyerDetails,
          
        },
        
      ]
    },
  ]);

  export default router