import React, { useEffect, useState } from 'react'
import { Link, useParams, useRouteLoaderData } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Bookmark, MessageSquare, Share2 } from 'lucide-react'
import axios from 'axios'
import { FaHeart, FaRegHeart } from 'react-icons/fa6'

import './BlogView.css' 
import { serverUrl } from '../../App'
import { setBlog } from '../../redux/blogSlice'
import CommentBox from '../../component/CommentBox/CommentBox'

const BlogView = () => {
    const params = useParams()
    const blogId = params.blogId
    const { blog } = useSelector(store => store.blog)
    const { userData } = useSelector(store => store.user)
    const selectedBlog = blog.find(blog => blog._id === blogId)
    // const { comment } = useSelector(store => store.comment)
    const liked = selectedBlog?.likes?.includes(userData?._id);
const blogLike = selectedBlog?.likes?.length || 0;

    const dispatch = useDispatch()

  const likeOrDislikeHandler = async () => {
  try {
    const action = liked ? "dislike" : "like";

    const res = await axios.get(
      `${serverUrl}/api/blog/${selectedBlog._id}/${action}`,
      { withCredentials: true }
    );

    if (res.data.success) {
      const updatedBlogs = blog.map(b =>
        b._id === selectedBlog._id
          ? {
              ...b,
              likes: liked
                ? b.likes.filter(id => id !== userData._id)
                : [...b.likes, userData._id]
            }
          : b
      );

      dispatch(setBlog(updatedBlogs));
    }
  } catch (error) {
    console.log(error);
  }
};


    const changeTimeFormat = (isoDate) => {
        const date = new Date(isoDate);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        return date.toLocaleDateString('en-GB', options);
    }

    const handleShare = (blogId) => {
        const blogUrl = `${window.location.origin}/blogs/${blogId}`;
        if (navigator.share) {
            navigator.share({
                title: 'Check out this blog!',
                url: blogUrl,
            }).catch((err) => console.log('Error sharing:', err));
        } else {
            navigator.clipboard.writeText(blogUrl).then(() => {
              
            });
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    if (!selectedBlog) return <div className="loading">Loading...</div>

    return (
        <div className='blog-view-page'>
            <div className='blog-view-container'>
                
                {/* Custom Breadcrumb */}
                <nav className="custom-breadcrumb">
                    <Link to="/">Home</Link>
                    <span className="separator">/</span>
                    <Link to="/blogs">Blogs</Link>
                    <span className="separator">/</span>
                    <span className="current-page">{selectedBlog?.title}</span>
                </nav>

                {/* Blog Header */}
                <header className="blog-header">
                    <h1 className="blog-main-title">{selectedBlog?.title}</h1>
                    <div className="author-meta-container">
                        <div className="author-info">
                            <div className="custom-avatar">
                                <img src={selectedBlog?.author.photoUrl} alt="Author" />
                            </div>
                            <div className="author-details">
                                <p className="author-name">{selectedBlog?.author.firstName} {selectedBlog.author.lastName}</p>
                                <p className="author-job">{selectedBlog?.author.occupation}</p>
                            </div>
                        </div>
                        <div className="publish-date">
                            Published on {changeTimeFormat(selectedBlog?.createdAt)} • 8 min read
                        </div>
                    </div>
                </header>

                {/* Featured Image */}
                <figure className="featured-image-box">
                    <img src={selectedBlog?.thumbnail} alt="Thumbnail" />
                    <figcaption>{selectedBlog?.subtitle}</figcaption>
                </figure>

                {/* Blog Content */}
                <article 
                    className='blog-body-content' 
                    dangerouslySetInnerHTML={{ __html: selectedBlog?.description }} 
                />

                <footer className='blog-footer'>
                    {/* Custom Badges */}
                    <div className="tags-container">
                        <span className="custom-badge-simple">Next.js</span>
                        <span className="custom-badge-simple">React</span>
                        <span className="custom-badge-simple">Web Development</span>
                        <span className="custom-badge-simple">JavaScript</span>
                    </div>

                    {/* Engagement Actions */}
                    <div className="engagement-bar">
                        <div className="left-actions">
                            <button onClick={likeOrDislikeHandler} className="action-btn">
                                {liked ? <FaHeart size={'22'} className='text-red-600' /> : <FaRegHeart size={'22'} />}
                                <span>{blogLike}</span>
                            </button>
                            <button className="action-btn">
                                <MessageSquare size={20} />
                                {/* <span>{comment?.length} Comments</span> */}
                            </button>
                        </div>
                        <div className="right-actions">
                            <button className="action-btn icon-only">
                                <Bookmark size={20} />
                            </button>
                            <button onClick={() => handleShare(selectedBlog._id)} className="action-btn icon-only">
                                <Share2 size={20} />
                            </button>
                        </div>
                    </div>
                </footer>

                <CommentBox selectedBlog={selectedBlog} />
            </div>
        </div>
    )
}

export default BlogView