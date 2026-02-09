import React, { useRef, useState } from 'react'
import JoditEditor from 'jodit-react';
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'

import './UpdateBlog.css' // CSS file import
import { serverUrl } from '../../App';
const UpdateBlog = () => {
    const editor = useRef(null);
    const [loading, setLoading] = useState(false)
    const [publish, setPublish] = useState(false)
    const params = useParams()
    const id = params.blogId
    const navigate = useNavigate()
    const dispatch = useDispatch()
     const {yourBlog}=useSelector(state=>state.blog)
    console.log("user blog",yourBlog)
    const selectBlog = yourBlog?.find(blog => blog._id === id)

    const [content, setContent] = useState(selectBlog?.description || "");

    const [blogData, setBlogData] = useState({
        title: selectBlog?.title || "",
        subtitle: selectBlog?.subtitle || "",
        category: selectBlog?.category || "",
    });
    const [thumbnail, setThumbnail] = useState(null);
    const [previewThumbnail, setPreviewThumbnail] = useState(selectBlog?.thumbnail);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBlogData((prev) => ({ ...prev, [name]: value }));
    };

    const selectThumbnail = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setThumbnail(file);
            const fileReader = new FileReader();
            fileReader.onloadend = () => setPreviewThumbnail(fileReader.result);
            fileReader.readAsDataURL(file);
        }
    };

    const updateBlogHandler = async () => {
        const formData = new FormData();
        formData.append("title", blogData.title);
        formData.append("subtitle", blogData.subtitle);
        formData.append("description", content);
        formData.append("category", blogData.category);
        if (thumbnail) formData.append("file", thumbnail);

        try {
            setLoading(true)
             const res = await axios.get(`${serverUrl}/api/blog/update-blog/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
                withCredentials: true,
               
            })
            if (res.data.success) {
               
                console.log(res)
            }
        } catch (error) {
            console.log(error);
            
        } finally {
            setLoading(false)
        }
    }

    const togglePublishUnpublish = async (action) => {
        try {
            const res = await axios.patch(`${serverUrl}/api/blog/publish/${id}`, { action }, { withCredentials: true })
            if (res.data.success) {
                setPublish(!publish)
              
                navigate(`/dashboard/your-blog`)
            }
        } catch (error) {
            console.log(error);
        }
    }

    const deleteBlog = async () => {
        if(!window.confirm("Are you sure?")) return;
        try {
            const res = await axios.delete(`https://blog-app-ncar.onrender.com/api/v1/blog/delete/${id}`, { withCredentials: true })
            if (res.data.success) {
                const updatedBlogData = blog.filter((b) => b._id !== id);
                
                navigate('/dashboard/your-blog')
            }
        } catch (error) {
           
        }
    }

    return (
        <div className='update-container'>
            <div className='update-card'>
                <header className='update-header'>
                    <h1 className='update-title'>Basic Blog Information</h1>
                    <p className='update-subtitle-text'>Make changes to your blogs here. Click publish when you're done.</p>
                    
                    <div className="action-buttons">
                        <button 
                            className="btn btn-primary"
                            onClick={() => togglePublishUnpublish(selectBlog?.isPublished ? "false" : "true")}
                        >
                            {selectBlog?.isPublished ? "UnPublish" : "Publish"}
                        </button>
                        <button className="btn btn-danger" onClick={deleteBlog}>Remove Blog</button>
                    </div>
                </header>

                <div className='update-form'>
                    <div className='form-group'>
                        <label>Title</label>
                        <input type="text" name="title" value={blogData.title} onChange={handleChange} className="form-input" />
                    </div>

                    <div className='form-group'>
                        <label>Subtitle</label>
                        <input type="text" name="subtitle" value={blogData.subtitle} onChange={handleChange} className="form-input" />
                    </div>

                    <div className='form-group'>
                        <label>Description</label>
                        <div className="editor-wrapper">
                            <JoditEditor
                                ref={editor}
                                value={content}
                                onChange={newContent => setContent(newContent)}
                            />
                        </div>
                    </div>

                    <div className='form-group'>
                        <label>Category</label>
                        <select 
                            name="category" 
                            value={blogData.category} 
                            onChange={handleChange} 
                            className="form-select"
                        >
                            <option value="" disabled>Select a category</option>
                            <option value="Web Development">Web Development</option>
                            <option value="Digital Marketing">Digital Marketing</option>
                            <option value="Blogging">Blogging</option>
                            <option value="Photography">Photography</option>
                            <option value="Cooking">Cooking</option>
                        </select>
                    </div>

                    <div className='form-group'>
                        <label>Thumbnail</label>
                        <input type="file" onChange={selectThumbnail} accept="image/*" className="form-file" />
                        {previewThumbnail && (
                            <img src={previewThumbnail} className="thumbnail-preview" alt="Preview" />
                        )}
                    </div>

                    <div className='footer-buttons'>
                        <button className="btn btn-outline" onClick={() => navigate(-1)}>Back</button>
                        <button className="btn btn-primary" onClick={updateBlogHandler} disabled={loading}>
                            {loading ? "Please Wait..." : "Save Changes"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UpdateBlog