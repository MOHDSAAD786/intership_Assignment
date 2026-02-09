import React from 'react'
import Navbar from '../../component/Navbar/Navbar'
import Header from '../../component/Header/Header'
import BlogList from '../../component/BlogList/BlogList'
import Footer from '../../component/Footer/Footer'
import RecentBlog from '../../component/RecentBlog/RecentBlog'

function Home() {
  return (
    <div className='n-top-container'>
      <Navbar/>
      <Header/>
      <RecentBlog/>
      <Footer/>
    </div>
  )
}

export default Home