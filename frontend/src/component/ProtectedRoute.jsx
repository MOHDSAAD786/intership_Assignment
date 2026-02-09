
import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { store } from '../redux/store'
import { ChartNoAxesColumnDecreasing } from 'lucide-react'

const ProtectedRoute = ({children}) => {
    const {userData}=useSelector(store=>store.user)
    console.log(userData,"User procted")
    
  return (
    <div>
      {
        userData ? children:<Navigate to={'/login'}/>
      }
    </div>
  )
}

export default ProtectedRoute