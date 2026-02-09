import React, { useState } from 'react'
import "./Login.css"
import { useNavigate } from 'react-router-dom'
import { IoEyeSharp } from "react-icons/io5";
import { HiMiniEyeSlash } from "react-icons/hi2";
import { IoArrowBack } from "react-icons/io5";
import axios from 'axios';
import { serverUrl } from '../../App';
import { useDispatch } from 'react-redux';
import { setUserData } from '../../redux/userSlice';
function Login() {
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const[showPassword,setShowPassword]=useState(false)
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const handleSubmitForm=async(e)=>{
    e.preventDefault();
    const result=await axios.post(`${serverUrl}/api/auth/login`,{email,password},{withCredentials:true})
     dispatch(setUserData(result.data))
     navigate('/')
  }
  return (
    <div className='main-container-login'id='login'>
       <div className="back-arrow" onClick={() => navigate('/')}>
        <IoArrowBack />
      </div>
      <div className='form-div'>
        <div className='content-div'>
        <h2>Login <span>Account</span></h2>
        <p>Enter Your details and login your Account</p>
        </div>
        <form onSubmit={()=>handleSubmitForm()}>
          <div className='input-div'>
          <label>Email</label>
          <input type="text" placeholder='Enter Your Email id' value={email} onChange={(e)=>setEmail(e.target.value)}/>
          </div>
         <div className="password-div">
  <div className="input-div password-wrapper">
    <label>Password</label>

    <div className="password-input">
      <input
        
        type={showPassword?"text":"password"}
        placeholder="Enter Your Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />
      {showPassword? <HiMiniEyeSlash className='eye-icon' onClick={()=>setShowPassword((prev)=>(!prev))}/>:<IoEyeSharp className="eye-icon" onClick={()=>setShowPassword((prev)=>(!prev))}/>}
     
    </div>
  </div>
</div>
         <button type='submit'>Login</button>
        </form>
        <p className='signup-p'>Don’t have an account? Go to <span onClick={()=>navigate('/signup')}>Signup</span></p>

      </div>
    </div>
  )
}

export default Login