import { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setBlog } from "../redux/blogSlice";
import { serverUrl } from "../App";

const useGetAllBlogs = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/blog/get-all-blog`);
        if (res.data.success) {
          dispatch(setBlog(res.data.blogs));
          console.log(res.data.blogs)
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchBlogs();
  }, [dispatch]);
};

export default useGetAllBlogs;
