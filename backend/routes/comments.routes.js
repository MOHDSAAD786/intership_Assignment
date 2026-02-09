import express from "express"
import isAuth from "../middlewere/isAuth.js";
import { createComment, deleteComment, editComment, getAllCommentsOnMyBlogs, getCommentsOfPost, likeComment } from "../controllers/comments.controllers.js";
import { likeBlog } from "../controllers/Blog.controllers.js";

const commentRouter=express.Router()

commentRouter.get("/my-blogs/comments",isAuth,getAllCommentsOnMyBlogs)
commentRouter.post("/:id/create",isAuth,createComment)
commentRouter.delete("/:id/delete",isAuth,deleteComment)
commentRouter.put("/:id/edit",isAuth, editComment)
commentRouter.get("/:id/comment/all",getCommentsOfPost)
commentRouter.get("/:id/like",isAuth,likeComment)






export default commentRouter