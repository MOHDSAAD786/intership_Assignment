import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import axios from 'axios';


import { Search, LogOut, User, Edit, MessageSquare, Sun, Moon, Menu, X } from "lucide-react";
import Blog from "../../assets/Blog.jpg";
import Logo from "../../assets/logo.png"

import "./Navbar.css";
import { serverUrl } from '../../App';


const Navbar = () => {
    const { userData } = useSelector(store => store.user);
    const { theme } = useSelector(store => store.theme);
    const [searchTerm, setSearchTerm] = useState('');
    const [openNav, setOpenNav] = useState(false);
   
    
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${serverUrl}/api/user/logout`, { withCredentials: true });
            if (res.data.success) {
                navigate("/");
                
            }
        } catch (error) {
           console.log(error)
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim() !== '') {
            navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
            setSearchTerm('');
        }
    };

    return (
        <div className={`navbar-container ${theme === 'dark' ? 'dark' : ''}`}>
            <div className="nav-wrapper">
                
                {/* Logo */}
                <Link to="/" className="logo-section">
                    <img src={Blog} alt="Logo" className="logo-img" />
                </Link>

                {/* Search (Desktop) */}
                <form className="search-box" onSubmit={handleSearch}>
                    <input 
                        type="text" 
                        className="search-input" 
                        placeholder="Search..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button type="submit" className="custom-btn" style={{marginLeft: '-40px', background: 'transparent', color: '#666'}}>
                        <Search size={18} />
                    </button>
                </form>

                {/* Navigation Links */}
                <ul className="nav-links">
                    <li><NavLink to="/">Home</NavLink></li>
                    <li><NavLink to="/blogs">Blogs</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                </ul>

                {/* Actions */}
                <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                   

                    {userData ? (
                        <div className="profile-dropdown">
                           {userData?.photoUrl ? (
                           <img
                            src={userData.photoUrl}
                             alt="User"
                          className="avatar"
                          />
                      ) : (
                       <div className="avatar avatar-text">
                     {userData?.fistName?.charAt(0).toUpperCase()}
                       </div>
                        )}
                            <div className="dropdown-content">
                                <div className="dropdown-item" onClick={() => navigate('/dashboard/profile')}>
                                    <User size={16}/> Profile
                                </div>
                                <div className="dropdown-item" onClick={() => navigate('/dashboard/write-blog')}>
                                    <Edit size={16}/> Write Blog
                                </div>
                                <div className="dropdown-item" onClick={logoutHandler} style={{color: 'red'}}>
                                    <LogOut size={16}/> Logout
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div >
                            <Link to="/login" className='auth-button'><button >Login</button></Link>
                        </div>
                    )}
    {openNav && (
  <div className="mobile-nav">
   <div className="mobile-close" onClick={() => setOpenNav(false)}>
      <X size={40} />
    </div>
    <div className='mobile-nav-logo'>
     {userData?.photoUrl ? (
                           <img
                            src={userData.photoUrl}
                             alt="User"
                          className="avatar"
                          />
                      ) : (
                          <img
                            src={Logo}
                             alt="User"
                          className="avatar"
                          />
                        )}
                        <h2>
                       {userData? userData?.fistName :"Hello User"}
                           
                           </h2>
    </div>
    <div className='mobile-nav-link'>
    <NavLink to="/" onClick={() => setOpenNav(false)}  className={"nav-link"}>Home</NavLink >
    <NavLink to="/blogs" onClick={() => setOpenNav(false)}  className={"nav-link"}>Blogs</NavLink>
    <NavLink to="/about" onClick={() => setOpenNav(false)}  className={"nav-link"}>About</NavLink>
    </div>
    <hr />

           {userData ? (
              <>
        <button
          onClick={() => {
            logoutHandler();
            setOpenNav(false);
          }}
         className='auth-button'
        >
          Logout
        </button>
      </>
    ) : (
      <NavLink to="/login" onClick={() => setOpenNav(false)} className={"auth-button"}>
        Login
      </NavLink>
    )}
  </div>
)}


                    {/* Mobile Menu Toggle */}
                    <div className="mobile-toggle" onClick={() => setOpenNav(true)}>
                        {!openNav && <Menu />}
                    </div>
                </div>
            </div>
            
            {/* You can still keep your ResponsiveMenu component here */}
            {/* <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav} logoutHandler={logoutHandler}/> */}
        </div>
    );
};

export default Navbar;