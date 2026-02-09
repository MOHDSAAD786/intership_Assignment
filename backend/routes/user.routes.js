import express from "express"
import isAuth from "../middlewere/isAuth.js";
import { getCurrentUser, login, logout, register, updateProfile } from "../controllers/user.controllers.js";
import {singleUpload} from "../middlewere/multer.js"
const userRouter=express.Router()

userRouter.post("/signup",register)

userRouter.put("/profile-update",isAuth,singleUpload,updateProfile)
userRouter.get("/current",isAuth,getCurrentUser);
userRouter.get("/logout",logout);


export default userRouter