import { ChartColumnBig, FolderPlus, SquareUser } from 'lucide-react'
import { LiaCommentSolid } from "react-icons/lia";
import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaRegEdit } from 'react-icons/fa';
import './Sidebar.css'; 

const Sidebar = () => {
  return (
    <div className='sidebar-container'>
      <div className='sidebar-content'>
        
        <NavLink 
          to='/dashboard/profile' 
          className={({ isActive }) => `nav-item ${isActive ? "active-link" : ""}`}
        >
          <SquareUser />
          <span>Profile</span>
        </NavLink>

        <NavLink 
          to='/dashboard/your-blog' 
          className={({ isActive }) => `nav-item ${isActive ? "active-link" : ""}`}
        >
          <ChartColumnBig />
          <span>Your Blogs</span>
        </NavLink>

        <NavLink 
          to='/dashboard/comments' 
          className={({ isActive }) => `nav-item ${isActive ? "active-link" : ""}`}
        >
          <LiaCommentSolid />
          <span>Comments</span>
        </NavLink>

        <NavLink 
          to='/dashboard/write-blog' 
          className={({ isActive }) => `nav-item ${isActive ? "active-link" : ""}`}
        >
          <FaRegEdit/>
          <span>Create Blog</span>
        </NavLink>

      </div>
    </div>
  )
}

export default Sidebar;