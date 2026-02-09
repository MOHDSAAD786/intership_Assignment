import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Loader2 } from 'lucide-react'
import './CreateBlog.css'
import { serverUrl } from '../../App'

const CreateBlog = () => {
    const [loading, setLoading] = useState(false)
    const [title, setTitle] = useState("")
    const [category, setCategory] = useState("")
    const navigate = useNavigate()

    const createBlogHandler = async () => {
        if (!title || !category) return;
        
        try {
            setLoading(true)
            const res = await axios.post(`${serverUrl}/api/blog/create-blog`, { title, category }, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            })
            if (res.data.success) {
                navigate(`/dashboard/write-blog/${res.data.blog._id}`)
            }
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='createblog-container'>
            <div className='createblog-card'>
                <h1 className='createblog-title'>Let's create blog</h1>
                <p className='createblog-desc'>
                    Fill in the details below to start your new blogging journey. 
                    Choose a catchy title and the right category.
                </p>

                <div className='form-wrapper'>
                    <div className='input-group'>
                        <label className='custom-label'>Blog Title</label>
                        <input 
                            type="text" 
                            placeholder="Enter a creative name..." 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            className="custom-input"
                        />
                    </div>

                    <div className='input-group'>
                        <label className='custom-label'>Select Category</label>
                        <select 
                            className='custom-select' 
                            value={category} 
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="" disabled>Choose one...</option>
                            <option value="Web Development">Web Development</option>
                            <option value="Digital Marketing">Digital Marketing</option>
                            <option value="Blogging">Blogging</option>
                            <option value="Photography">Photography</option>
                            <option value="Cooking">Cooking</option>
                        </select>
                    </div>

                    <div className='button-group'>
                        <button 
                            className="submit-btn" 
                            disabled={loading || !title || !category} 
                            onClick={createBlogHandler}
                        >
                            {loading ? (
                                <><Loader2 className='spinner' size={18} /> Please wait</>
                            ) : "Create Blog"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateBlog