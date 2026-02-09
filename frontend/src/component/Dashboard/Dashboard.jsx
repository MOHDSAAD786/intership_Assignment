
import React from 'react'
import { Outlet } from 'react-router-dom'
import './Dashboard.css' 
import Sidebar from '../Sidebar/Sidebar'
import Navbar from '../Navbar/Navbar'
import { useSelector } from 'react-redux'

const Dashboard = () => {
    return (
        <div className='dashboard-layout'>
          
            <Sidebar />
            <Navbar/>
            <main className='dashboard-main-content'>
                <Outlet />
            </main>
        </div>
    )
}

export default Dashboard