import { createBrowserRouter, RouterProvider } from "react-router-dom";

import useGetCurrentUser from "./hooks/useGetCurrentUser";
import useGetAllBlogs from "./hooks/useGetAllBlogs";
import useGetUserBlogs from "./hooks/useGetUserBlogs";

import Home from "./Page/Home/Home";
import Login from "./Page/Login/Login";
import SignUp from "./Page/SignUp/SignUp";
import Dashboard from "./component/Dashboard/Dashboard";
import ProtectedRoute from "./component/ProtectedRoute";
import Profile from "./Page/Profile/Profile";
import CreateBlog from "./Page/CreateBlog/CreateBlog";
import UpdateBlog from "./Page/UpdateBlog/UpdateBlog";
import YourBlog from "./Page/yourBlog/YourBlog";
import Comments from "./Page/Comments/Comments";
import { useSelector } from "react-redux";
import BlogView from "./Page/BlogView/BlogView";
import Navbar from "./component/Navbar/Navbar";
import Blog from "./Page/Blog/Blog";
import Footer from "./component/Footer/Footer";

export const serverUrl = "http://localhost:5500";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
     path:"/blogs",
     element:<><Navbar/><Blog/><Footer/></>
   
  },
  {
    path:"/about",
    element:<Home/>

  },
   {
    path: "/blogs/:blogId",
    element: <><Navbar/><ProtectedRoute><BlogView /></ProtectedRoute></>
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Profile />,
      },
      {
        path: "write-blog",
        element: <CreateBlog />,
      },
      {
        path: "write-blog/:blogId",
        element: <UpdateBlog />,
      },
      {
        path: "your-blog",
        element: <YourBlog />,
      },
      {
        path: "comments",
        element: <Comments />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
]);

function App() {
  // data fetching hooks
 
  useGetCurrentUser();
  useGetUserBlogs();
  useGetAllBlogs();

  return <RouterProvider router={router} />;
}

export default App;
