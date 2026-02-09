import React, { useState } from 'react'
import "./BlogList.css"
// import { categories } from '../../assets/dummydata'

import Card from '../Card/Card'

function BlogList({blog}) {
  

  return (
    <div className='blog-list'>
      <div className='blog-categories'>
        {categories.map((item) => (
          <div key={item} className='categories'>
            <button
              // className={selectedCategory === item ? "select-categories" : ".select-categories-none"}
              // onClick={() => setSelectedCategory(item)}
            >
              {item}
            </button>

          </div>
          
        ))}
      </div>
      <div className='Blog-item'>
      {blog?.map((item)=>(
        <Card key={item._id} blog={item}/>
      ))}
     </div>
    </div>
  )
}

export default BlogList
