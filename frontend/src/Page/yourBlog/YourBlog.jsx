import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BsThreeDotsVertical } from 'react-icons/bs';
import axios from 'axios';
import { serverUrl } from '../../App';
import { setYourBlog } from '../../redux/blogSlice';
import './YourBlog.css';

const YourBlog = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { yourBlog } = useSelector(store => store.blog);
    const [openDropdown, setOpenDropdown] = useState(null);

    const getOwnBlog = async () => {
        try {
            const res = await axios.get(`${serverUrl}/api/blog/current-user-blog`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setYourBlog(res.data.blogs));
            }
        } catch (error) {
            console.error("Error fetching blogs:", error);
        }
    };

    const deleteBlog = async (id) => {
        if (!window.confirm("Are you sure you want to delete this blog?")) return;
        try {
            const res = await axios.delete(`${serverUrl}/api/blog/delete/${id}`, { withCredentials: true });
            if (res.data.success) {
                const updatedBlogData = yourBlog.filter((blogItem) => blogItem?._id !== id);
                dispatch(setYourBlog(updatedBlogData));
                setOpenDropdown(null);
            }
        } catch (error) {
            console.error("Error deleting blog:", error);
        }
    };

    useEffect(() => {
        getOwnBlog();
    }, []);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-GB");
    };

    const toggleDropdown = (id) => {
        setOpenDropdown(openDropdown === id ? null : id);
    };

    return (
        <div className='yourblog-container'>
            <div className='yourblog-wrapper'>
                <div className="custom-card table-card">
                    <div className="table-responsive">
                        <table className="custom-table">
                            <caption className="table-caption">A list of your recent blogs.</caption>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th className="hide-on-mobile">Category</th>
                                    <th className="hide-on-mobile">Date</th>
                                    <th className="text-center-header">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {yourBlog && yourBlog.length > 0 ? (
                                    yourBlog.map((item) => (
                                        <tr key={item._id}>
                                            <td>
                                                <div className="title-cell">
                                                    {item.thumbnail && (
                                                        <img src={item.thumbnail} alt="" className='thumbnail' />
                                                    )}
                                                    <h1 
                                                        className='blog-title-link' 
                                                        onClick={() => navigate(`/blogs/${item._id}`)}
                                                    >
                                                        {item.title}
                                                    </h1>
                                                </div>
                                            </td>
                                            <td className="hide-on-mobile">{item.category}</td>
                                            <td className="hide-on-mobile">{formatDate(item.createdAt)}</td>
                                            <td className="action-cell">
                                                <div className="action-wrapper">
                                                    <button
                                                        className="dots-btn"
                                                        onClick={() => toggleDropdown(item._id)}
                                                    >
                                                        <BsThreeDotsVertical />
                                                    </button>

                                                    {openDropdown === item._id && (
                                                        <div className="custom-dropdown">
                                                            <div
                                                                className="dropdown-item"
                                                                onClick={() => navigate(`/dashboard/write-blog/${item._id}`)}
                                                            >
                                                                <Edit size={16} /> Edit
                                                            </div>
                                                            <div
                                                                className="dropdown-item delete-text"
                                                                onClick={() => deleteBlog(item._id)}
                                                            >
                                                                <Trash2 size={16} /> Delete
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center">No blogs found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default YourBlog;