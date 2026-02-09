import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import './Blog.css' 
import BlogCardList from '../../component/BlogCardList/BlogCardList'
import { setBlog } from '../../redux/blogSlice'

// Your dummy data
export const blogJson = [
    {
        "id": 1,
        "title": "The Ultimate Guide to Digital Marketing in 2025",
        "author": "Rohit Singh",
        "date": "2025-03-27",
        "content": "Digital marketing is constantly evolving. In 2025, businesses must focus on AI-driven strategies...",
        "tags": ["digital marketing", "SEO", "social media", "PPC"],
        "category": "Marketing",
        // "image": LMS
    },
    {
        "id": 2,
        "title": "Building a Full-Stack LMS with MERN Stack",
        "author": "Rohit Singh",
        "date": "2025-03-27",
        "content": "A step-by-step guide to building a Learning Management System (LMS) using React, Tailwind CSS...",
        "tags": ["MERN stack", "LMS", "React", "Node.js"],
        "category": "Web Development",
        // "image": LMS
    },
    {
        "id": 3,
        "title": "Top 10 WordPress Plugins for 2025",
        "author": "Rohit Singh",
        "date": "2025-03-27",
        "content": "WordPress remains the most popular CMS. This article covers the top 10 must-have plugins...",
        "tags": ["WordPress", "plugins", "SEO", "website optimization"],
        "category": "WordPress",
        // "image": LMS
    }
]

const Blog = () => {
    const dispatch = useDispatch()
    
    // Accessing blogs from Redux store
    const { blog } = useSelector(store => store.blog)

    useEffect(() => {
        // Instead of an API call, we dispatch the dummy data directly
        dispatch(setBlog(blogJson))
    }, [dispatch])

    return (
        <div className="blog-container">
            <div className="header-section">
                <h1 className="main-title">Our Blogs</h1>
                <hr className="red-divider" />
            </div>

            <div className="blog-grid">
                {
                    // Check if blog exists in store, then map
                    blog && blog.length > 0 ? (
                        blog.map((item) => (
                            <BlogCardList blog={item} key={item.id} />
                        ))
                    ) : (
                        <p>Loading dummy blogs...</p>
                    )
                }
            </div>
        </div>
    )
}

export default Blog