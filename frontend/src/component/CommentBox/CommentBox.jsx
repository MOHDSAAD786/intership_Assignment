import React, { useEffect, useState } from 'react'
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { LuSend } from "react-icons/lu";
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';

import { Edit, Trash2 } from 'lucide-react';
import { BsThreeDots } from "react-icons/bs";
import './CommentBox.css'; // Custom CSS import
import { serverUrl } from '../../App';
import { setComment } from '../../redux/commentSlice';
import { setBlog } from '../../redux/blogSlice';

const CommentBox = ({ selectedBlog }) => {
    const { userData } = useSelector(store => store.user)
    const { comment } = useSelector(store => store.comment)
    const { blog } = useSelector(store => store.blog)
    
    const [content, setContent] = useState("")
    const [activeReplyId, setActiveReplyId] = useState(null);
    const [replyText, setReplyText] = useState('');
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editedContent, setEditedContent] = useState('');
    const [openDropdownId, setOpenDropdownId] = useState(null); // Custom Dropdown State

    const dispatch = useDispatch()

    const handleReplyClick = (commentId) => {
        setActiveReplyId(activeReplyId === commentId ? null : commentId);
        setReplyText('');
    };

    const changeEventHandler = (e) => {
        setContent(e.target.value);
    }

    useEffect(() => {
        const getAllCommentsOfBlog = async () => {
            try {
                const res = await axios.get(`${serverUrl}/api/comment/${selectedBlog._id}/comment/all`)
                dispatch(setComment(res.data.comments))
            } catch (error) {
                console.log(error);
            }
        }
        getAllCommentsOfBlog()
    }, [selectedBlog._id, dispatch])

    const commentHandler = async () => {
        if (!content.trim()) return;
        try {
            const res = await axios.post(`${serverUrl}/api/comment/${selectedBlog._id}/create`, { content }, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true
            });
            if (res.data.success) {
                const updatedCommentData = [...comment, res.data.comment];
                dispatch(setComment(updatedCommentData))
                const updatedBlogData = blog.map(p =>
                    p._id === selectedBlog._id ? { ...p, comments: updatedCommentData } : p
                );
                dispatch(setBlog(updatedBlogData))
               
                setContent("")
            }
        } catch (error) {
            console.log(error)
        }
    }

    const deleteComment = async (commentId) => {
        try {
            const res = await axios.delete(`${serverUrl}/api/comment/${commentId}/delete`, { withCredentials: true })
            if (res.data.success) {
                const updatedCommentData = comment.filter((item) => item._id !== commentId)
                dispatch(setComment(updatedCommentData))
              
                setOpenDropdownId(null);
            }
        } catch (error) {
              console.log(error)
        }
    }

    const editCommentHandler = async (commentId) => {
        try {
            const res = await axios.put(`${serverUrl}/api/comment/${commentId}/edit`, 
                { content: editedContent }, 
                { withCredentials: true, headers: { "Content-Type": "application/json" } }
            );
            if (res.data.success) {
                const updatedCommentData = comment.map(item =>
                    item._id === commentId ? { ...item, content: editedContent } : item
                );
                dispatch(setComment(updatedCommentData));
              
                setEditingCommentId(null);
            }
        } catch (error) {
             console.log(error)
        }
    };

    const likeCommentHandler = async (commentId) => {
        try {
            const res = await axios.get(`${serverUrl}/api/comment/${commentId}/like`, { withCredentials: true });
            if (res.data.success) {
                const updatedCommentList = comment.map(item =>
                    item._id === commentId ? res.data.updatedComment : item
                );
                dispatch(setComment(updatedCommentList));
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="comment-section">
            {/* Current User Info */}
            <div className='user-comment-header'>
                <div className="custom-comment-avatar">
                    <img src={userData?.photoUrl} alt="User" />
                </div>
                <h3 className='user-name'>{userData?.firstName} {userData?.lastName}</h3>
            </div>

            {/* Comment Input */}
            <div className='comment-input-container'>
                <textarea
                    placeholder="Leave a comment..."
                    className="custom-textarea"
                    onChange={changeEventHandler}
                    value={content}
                />
                <button className="send-btn" onClick={commentHandler}><LuSend /></button>
            </div>

            {/* Comment List */}
            {comment.length > 0 && (
                <div className='comments-display-area'>
                    {comment.map((item, index) => (
                        <div key={index} className='single-comment-item'>
                            <div className='comment-main-row'>
                                <div className='comment-user-box'>
                                    <div className="custom-comment-avatar sm">
                                        <img src={item?.userId?.photoUrl} alt="User" />
                                    </div>
                                    <div className='comment-text-content'>
                                        <h4 className='commenter-name'>
                                            {item?.userId?.firstName} {item?.userId?.lastName} 
                                            <span className='comment-time'>yesterday</span>
                                        </h4>
                                        
                                        {editingCommentId === item?._id ? (
                                            <div className="edit-mode">
                                                <textarea
                                                    value={editedContent}
                                                    onChange={(e) => setEditedContent(e.target.value)}
                                                    className="custom-textarea edit"
                                                />
                                                <div className="edit-actions">
                                                    <button className="save-btn" onClick={() => editCommentHandler(item._id)}>Save</button>
                                                    <button className="cancel-btn" onClick={() => setEditingCommentId(null)}>Cancel</button>
                                                </div>
                                            </div>
                                        ) : (
                                            <p className='actual-comment-text'>{item?.content}</p>
                                        )}

                                        <div className='comment-footer-actions'>
                                            <div className='like-count' onClick={() => likeCommentHandler(item._id)}>
                                                {item.likes.includes(userData?._id) ? <FaHeart color='red' /> : <FaRegHeart />}
                                                <span>{item.numberOfLikes}</span>
                                            </div>
                                            <p onClick={() => handleReplyClick(item._id)} className='reply-trigger'>Reply</p>
                                        </div>
                                    </div>
                                </div>

                               
                                {console.log(String(userData?._id) === String(item?.userId?._id))}
                                {userData?._id === item?.userId?._id && (
                                    <div className="custom-dropdown-comment">
                                        <button className="dots-btn" onClick={(e) =>{
                                            e.stopPropagation();
                                            setOpenDropdownId(openDropdownId === item?._id ? null : item?._id)}}>
                                            <BsThreeDots />
                                            
                                        </button>
                
                                        {String(openDropdownId) === String(item._id) && (
                                            <div className="dropdown-content-comment">
                                                <div className="dropdown-item" onClick={() => {
                                                    setEditingCommentId(item._id);
                                                    setEditedContent(item.content);
                                                    setOpenDropdownId(null);
                                                }}>
                                                    <Edit size={14} /> Edit
                                                </div>
                                                <div className="dropdown-item delete" onClick={() => deleteComment(item._id)}>
                                                    <Trash2 size={14} /> Delete
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            
                            {/* Reply Input */}
                            {activeReplyId === item?._id && (
                                <div className='reply-input-wrapper'>
                                    <textarea
                                        placeholder="Reply here ..."
                                        className="custom-textarea reply"
                                        onChange={(e) => setReplyText(e.target.value)}
                                        value={replyText}
                                    />
                                    <button className="send-btn" onClick={commentHandler}><LuSend /></button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default CommentBox