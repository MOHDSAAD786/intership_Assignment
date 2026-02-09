import express from "express"
import isAuth from "../middlewere/isAuth.js";
import { singleUpload } from "../middlewere/multer.js"
import { createBlog, deleteBlog, dislikeBlog, getAllBlogs, getMyTotalBlogLikes, getOwnBlogs, likeBlog, updateBlog } from "../controllers/Blog.controllers.js";


const blogRouter=express.Router()

blogRouter.post("/create-blog",isAuth,createBlog)
blogRouter.put("/update-blog/:blogId",isAuth,singleUpload,updateBlog)
blogRouter.delete("/delete/:blogId",isAuth,deleteBlog)
blogRouter.get("/current-user-blog",isAuth,getOwnBlogs)
blogRouter.get("/get-all-blog",getAllBlogs)
blogRouter.get("/my-blogs/likes",isAuth,getMyTotalBlogLikes)
blogRouter.get("/:id/like",isAuth,likeBlog)
blogRouter.get("/:id/dislike",isAuth,dislikeBlog)
blogRouter.get("/publish/:id",dislikeBlog)




export default blogRouter