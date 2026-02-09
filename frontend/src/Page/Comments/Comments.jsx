import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../../App';
import './Comments.css';

const Comments = () => {
    const [allComments, setAllComments] = useState([]);
    const navigate = useNavigate();

    const getTotalComments = async () => {
        try {
            const res = await axios.get(`${serverUrl}/api/comment/my-blogs/comments`, { withCredentials: true });
            if (res.data.success) {
                setAllComments(res.data.comments);
            }
        } catch (error) {
            console.log("Error fetching comments:", error);
        }
    };

    useEffect(() => {
        getTotalComments();
    }, []);

    return (
        <div className="comments-container">
            <div className="comments-wrapper">
                <div className="comments-card">
                    <div className="table-responsive">
                        <table className="custom-table">
                            <thead>
                                <tr>
                                    <th>Blog Title</th>
                                    <th>Comment</th>
                                    <th className="hide-on-mobile">Author</th>
                                    <th className="text-center-header">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allComments?.length > 0 ? (
                                    allComments.map((comment, index) => (
                                        <tr key={comment._id || index}>
                                            <td className="blog-title-td">
                                                <div className="title-truncate">
                                                    {comment.postId?.title || "N/A"}
                                                </div>
                                            </td>
                                            <td>
                                                <div className="comment-content">
                                                    {comment.content}
                                                </div>
                                            </td>
                                            <td className="hide-on-mobile">
                                                <span className="author-badge">
                                                    {comment.userId?.firstName}
                                                </span>
                                            </td>
                                            <td className="action-cell">
                                                <div className="action-wrapper">
                                                    <Eye 
                                                        size={20}
                                                        className="action-icon" 
                                                        onClick={() => navigate(`/blogs/${comment.postId?._id}`)} 
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="no-data">
                                            No comments found.
                                        </td>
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

export default Comments;