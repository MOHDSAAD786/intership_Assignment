import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';

import axios from 'axios';
import './RecentBlog.css'; 

import Card from '../Card/Card';
import BlogCardList from '../BlogCardList/BlogCardList';

const tags = [
    { category: "Blogging" },
    { category: "Web Development" },
    { category: "Digital Marketing" },
    { category: "Cooking" },
    { category: "Photography" },
    { category: "Sports" },
]

const RecentBlog = () => {
    const { blog } = useSelector(store => store.blog)
    const [category, setCategory] = useState("")
    const navigate = useNavigate()
    const dispatch = useDispatch()

    

    return (
        <div className='recent-blog-page'>
            <div className='header-container'>
                <h1 className='main-title'>Recent Blogs</h1>
                <hr className='title-divider' />
            </div>

            <div className='main-content-layout'>
                {/* Left Section: Blog List */}
                <div className='blog-list-wrapper'>
                    <div className='blog-cards-container'>
                        {
                            blog?.slice(0, 4)?.map((blog, index) => {
                                return <BlogCardList key={index} blog={blog} />
                            })
                        }
                    </div>
                </div>

                {/* Right Section: Sidebar */}
                <aside className='sidebar-wrapper'>
                    <div className='sidebar-card-content'>
                        <h1 className='sidebar-heading'>Popular categories</h1>
                        <div className='tags-flex'>
                            {
                                tags.map((item, index) => (
                                    <span 
                                        key={index} 
                                        onClick={() => navigate(`/search?q=${item.category}`)} 
                                        className="simple-badge-ui"
                                    >
                                        {item.category}
                                    </span>
                                ))
                            }
                        </div>

                        <h1 className='sidebar-heading'>Subscribe to Newsletter</h1>
                        <p className='sidebar-subtext'>Get the latest posts and updates delivered straight to your inbox.</p>
                        
                        <div className="newsletter-form">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="simple-input-ui"
                            />
                            <button className="simple-btn-ui">Subscribe</button>
                        </div>

                        <div className='suggested-section'>
                            <h2 className="sidebar-heading">Suggested Blogs</h2>
                            <ul className="suggested-list">
                                {[
                                    '10 Tips to Master React',
                                    'Understanding CSS',
                                    'Improve SEO in 2026',
                                ].map((title, idx) => (
                                    <li key={idx} className="suggested-item-link">
                                        {title}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    )
}

export default RecentBlog