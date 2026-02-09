import React, { useState } from 'react'
import "./SignUp.css"
import { useNavigate } from 'react-router-dom'
import { IoEyeSharp } from "react-icons/io5";
import { HiMiniEyeSlash } from "react-icons/hi2";
import { IoArrowBack } from "react-icons/io5";
import axios from "axios"
import { serverUrl } from '../../App';
import { useDispatch } from "react-redux"
import { setUserData } from '../../redux/userSlice';
function SignUp() {
     const navigate=useNavigate()
     const dispatch=useDispatch();
     const[showPassword,setShowPassword]=useState(false)
     const[firstName,setFistName]=useState("")
     const[lastName,setLastName]=useState("")
     const[email,setEmail]=useState("")
     const[password,setPassword]=useState("")
     const handleSubmit=async(e)=>{
         e.preventDefault()
         try {
          const result=await axios.post(`${serverUrl}/api/user/signup`,{firstName,lastName,email,password},{withCredentials:true});
          console.log(result)
          if(result){
             dispatch(setUserData(result.data))
             navigate("/")
          }
         } catch (error) {
           console.log(error)
         }
     }
  return (


   
    <div className='main-container-signup' id='SignUp'>
        <div className="back-arrow" onClick={() => navigate('/')}>
  <IoArrowBack />
</div>

      <div className='form-div'>
        <div className='content-div'>
        <h2>Signup <span>Account</span></h2>
        <p>Enter your  details  below to create your Account</p>
        </div >
        <form onSubmit={handleSubmit}>
        <div className='name-row'>
         <div className='input-div'>
          <label>Fist Name</label>
          <input type="text" placeholder='Enter Fist Name' value={firstName} onChange={(e)=>setFistName(e.target.value)}/>
          </div>
           <div className='input-div'>
          <label>Last name</label>
          <input type="text" placeholder='Enter  Last Name' value={lastName} onChange={(e)=>setLastName(e.target.value)}/>
          </div>

          </div >
          <div  className='input-div'>
          <label>Email</label>
          <input type="text" placeholder='Enter Your Email id' value={email}  onChange={(e)=>setEmail(e.target.value)}/>
          </div>
         <div className="password-div">
          <div className="input-div password-wrapper">
         <label>Password</label>
    <div className="password-input">
      <input
       type={showPassword?"text":"password"}
        placeholder="Enter Your Password" value={password} onChange={(e)=>setPassword(e.target.value)}
      />
      {showPassword? <HiMiniEyeSlash className='eye-icon' onClick={()=>setShowPassword((prev)=>(!prev))}/>:<IoEyeSharp className="eye-icon" onClick={()=>setShowPassword((prev)=>(!prev))}/>}
    </div>
  </div>
</div>

          <button type='submit'>Sign UP</button>
        </form>
        <p className='signup-p'>Already  have an account? Go to <span onClick={()=>navigate('/login')}>Login</span></p>
        
      </div>
    </div>
  )
}

export default SignUp