import { configureStore } from "@reduxjs/toolkit"
import userSlice from "./userSlice"
import themeSlice from "./themeSlice"
import blogSlice from "./blogSlice"
import commentSlice from "./commentSlice"
export const store=configureStore({
    reducer:{
        user:userSlice,
        theme:themeSlice,
        blog:blogSlice,
        comment:commentSlice
    }
})