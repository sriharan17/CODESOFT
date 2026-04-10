import React from 'react'
import "./Home.css"
import { Link } from "react-router-dom";
import OfferBanner from '../Components/OfferBanner';
import OfferProduct from '../Components/OfferProduct';
import { useState } from 'react';




const Home = () => {

  const [cart, setCart] = useState([])
const addToCart = (item)=>{
  setCart ([...cart, item]);
  console.log("Added:", item);
 
}

  return (
 
    <div className="home-container">
      {/* 🟦 HERO SECTION */}
      <div className="hero">
        <h1>Welcome to ACCESSO</h1>
        <p>Discover the best products at amazing prices</p>
        <Link to="/product">
          <button className="shop-btn">Shop Now</button>
        </Link>
      </div>

      {/* 🛍️ FEATURED CATEGORIES */}
      <div className="categories">
        <h2>Shop by Category</h2>

        <div className="category-grid">
          <div className="category-card">Beauty</div>
          <div className="category-card">Fragrances</div>
          <div className="category-card">Electronics</div>
          <div className="category-card">Groceries</div>
        </div>
      </div>
      
<div>
      {/* 🎉 SPECIAL OFFERS */}
      <OfferBanner />
      <OfferProduct addToCart={addToCart} />
 </div>


      {/* ⭐ FEATURES */}
      <div className="features">
        <div>🚚 Free Delivery</div>
        <div>💳 Secure Payment</div>
        <div>🔄 Easy Returns</div>
      </div>
      <div className='footer'>
      <div className='footer-section'>
        <h3> Get TO Know Us</h3>
        <p>About Us</p>
        <p>Careers</p>
        <p>Press Releases</p>
        </div>
        <div className='footer-section1'>
        <h3> Connect With Us</h3>
        <p>Facebook</p>
        <p>Twitter</p>
        <p>Instagram</p>
        </div>
        <div className='footer-section2'>
        <h3> Make Money With Us</h3>
        <p>Sell on ACCESSO</p>
        <p>Advertise Your Products</p>
        <p>Become an Affiliate</p>
        </div >
        <div className='footer-section3'>
        <h3> Let Us Help You</h3>
        <p>Your Account</p>
        <p>Returns Centre</p>
        <p>Help</p>
        </div>
      </div>
      <div className='copyright'>
        <p>&copy; 2024 ACCESSO. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Home