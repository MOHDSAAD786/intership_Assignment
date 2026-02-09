import React from "react";
import "./Card.css";

function Card({ blog }) {
    console.log("blog",blog)
    if(!blog) return null
   
    const {title,description,category,image,id,author,date}=blog;
  return (
    <div className="blog-card">
      <img src={image} alt="" />

      <div className="blog-card-content">
        <span className="blog-category">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="blog-footer">
          <span>{author}</span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
}

export default Card;
