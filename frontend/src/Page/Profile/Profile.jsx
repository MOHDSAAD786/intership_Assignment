import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaFacebook, FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { Loader2 } from 'lucide-react';
import userLogo from "../../assets/logo.png";
import axios from 'axios';
import './Profile.css';
import { serverUrl } from '../../App';


const Profile = () => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const { userData } = useSelector(store => store.user);
    console.log(userData)
    const [input, setInput] = useState({
        firstName: userData?.firstName || "",
        lastName: userData?.lastName || "",
        occupation: userData?.occupation || "",
        bio: userData?.bio || "",
        facebook: userData?.facebook || "",
        linkedin: userData?.linkedin || "",
        github: userData?.github || "",
        instagram: userData?.instagram || "",
        file: null
    });

    const changeEventHandler = (e) => {
        const { name, value } = e.target;
        setInput((prev) => ({ ...prev, [name]: value }));
    };

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.keys(input).forEach(key => {
            if (input[key]) formData.append(key, input[key]);
        });

        try {
            setLoading(true);
            const res = await axios.put(`${serverUrl}/api/user/profile-update`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
                withCredentials: true,
            });
            if (res.data.success) {
                setOpen(false);
               
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="profile-container">
            <div className="profile-wrapper">
                <div className="custom-card">
                    {/* Image Section */}
                    <div className="profile-sidebar">
                        <div className="custom-avatar">
                            <img src={userData?.photoUrl || userLogo} alt="Profile" />
                        </div>
                        <h1 className="occupation-text">
                            {userData?.occupation || "Mern Stack Developer"}
                        </h1>
                        <div className="social-links">
                            <a href={userData?.facebook} target="_blank" rel="noreferrer"><FaFacebook /></a>
                            <a href={userData?.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /></a>
                            <a href={userData?.github} target="_blank" rel="noreferrer"><FaGithub /></a>
                            <a href={userData?.instagram} target="_blank" rel="noreferrer"><FaInstagram /></a>
                        </div>
                    </div>

                    {/* Info Section */}
                    <div className="profile-info">
                        <h1 className="welcome-heading">Welcome {userData?.firstName}!</h1>
                        <p className="email-text">
                            <strong>Email : </strong>{userData?.email}
                        </p>
                        <div className="bio-section">
                            <label className="custom-label">About Me</label>
                            <p className="bio-box">
                                {userData?.bio || "I'm a passionate web developer..."}
                            </p>
                        </div>

                        <button className="btn-primary" onClick={() => setOpen(true)}>
                            Edit Profile
                        </button>
                    </div>
                </div>
            </div>

            {/* Custom Modal (Replaces Dialog) */}
            {open && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>Edit Profile</h2>
                            <p>Make changes to your profile here.</p>
                        </div>
                        
                        <div className="modal-body">
                            <div className="input-row">
                                <div className="input-group">
                                    <label>First Name</label>
                                    <input type="text" name="firstName" value={input.firstName} onChange={changeEventHandler} className="custom-input" />
                                </div>
                                <div className="input-group">
                                    <label>Last Name</label>
                                    <input type="text" name="lastName" value={input.lastName} onChange={changeEventHandler} className="custom-input" />
                                </div>
                            </div>

                            <div className="input-row">
                                <div className="input-group">
                                    <label>Facebook</label>
                                    <input type="text" name="facebook" value={input.facebook} onChange={changeEventHandler} className="custom-input" />
                                </div>
                                <div className="input-group">
                                    <label>Instagram</label>
                                    <input type="text" name="instagram" value={input.instagram} onChange={changeEventHandler} className="custom-input" />
                                </div>
                            </div>

                            <div className="input-group">
                                <label>Description</label>
                                <textarea name="bio" value={input.bio} onChange={changeEventHandler} className="custom-textarea" />
                            </div>

                            <div className="input-group">
                                <label>Picture</label>
                                <input type="file" accept="image/*" onChange={changeFileHandler} className="custom-file-input" />
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button className="btn-secondary" onClick={() => setOpen(false)}>Cancel</button>
                            <button className="btn-primary" onClick={submitHandler} disabled={loading}>
                                {loading ? <><Loader2 className="spinner" /> Please wait</> : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* <TotalProperty /> */}
        </div>
    );
};

export default Profile;