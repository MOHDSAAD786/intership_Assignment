import { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setYourBlog } from "../redux/blogSlice";
import { serverUrl } from "../App";

const useGetUserBlogs = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUserBlogs = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/api/blog/current-user-blog`,
          { withCredentials: true }
        );
        if (res.data.success) {
           console.log("fatch",res.data.blogs)
          dispatch(setYourBlog(res.data.blogs));
        }
        console.log(res.data.blogs)
      } catch (error) {
        console.log(error);
      }
    };

    fetchUserBlogs();
  }, [dispatch]);
};

export default useGetUserBlogs;
