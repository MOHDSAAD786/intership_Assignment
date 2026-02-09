import React from 'react'
import { useNavigate } from 'react-router-dom'
import './BlogCardList.css' 

const BlogCardList = ({ blog }) => {
    const navigate = useNavigate()
    const date = new Date(blog.createdAt)
    const formattedDate = date.toLocaleDateString("en-GB");

    return (
        <div className="custom-blog-card">
            {/* Image Section */}
            <div className="card-image-wrapper">
                <img 
                    src={blog.thumbnail} 
                    alt={blog.title} 
                    className='card-thumb-img' 
                />
            </div>

            {/* Content Section */}
            <div className="card-content-wrapper">
                <h2 className="card-title">{blog.title}</h2>
                <h3 className='card-subtitle'>{blog.subtitle}</h3>
                
                {/* Simple HTML Button with Custom Class */}
                <button 
                    onClick={() => navigate(`/blogs/${blog._id}`)} 
                    className="read-more-btn"
                >
                    Read More
                </button>
            </div>
        </div>
    )
}

export default BlogCardList