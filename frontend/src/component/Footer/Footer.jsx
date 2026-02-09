import React from "react";
import Blog from "../../assets/Blog.jpg";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-main-container">
      <div className="top-div">
        
        <div className="footer-icon">
          <img src={Blog} alt="Blog Logo" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Repellendus assumenda aperiam esse deserunt velit.
          </p>
        </div>

        <div className="footer-col">
          <h2>Quick Links</h2>
          <ul>
            <li>Home</li>
            <li>Best Sellers</li>
            <li>Offers & Deals</li>
            <li>Contact Us</li>
            <li>FAQs</li>
          </ul>
        </div>

        <div className="footer-col">
          <h2>Need Help?</h2>
          <ul>
            <li>Delivery Information</li>
            <li>Return & Refund</li>
            <li>Payment Methods</li>
            <li>Track Your Order</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className="footer-col">
          <h2>Follow Us</h2>
          <ul>
            <li>Instagram</li>
            <li>Twitter</li>
            <li>Facebook</li>
            <li>YouTube</li>
          </ul>
        </div>

      </div>

      <div className="bottom-line">
        © 2026 Your Blog. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
