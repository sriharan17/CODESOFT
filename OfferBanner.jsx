import React from 'react'
import "./OfferBanner.css"
import { Link } from "react-router-dom";
const OfferBanner = () => {
  return (
    <div className='banner'>
        <h3>Special Offer: 50% Off on All Products!</h3>
        <p>Don't miss out on this limited-time deal. Shop now and save big on your favorite items!</p>
       <Link to="/product"><button>Shop Now</button></Link>
    </div>
  )
}

export default OfferBanner