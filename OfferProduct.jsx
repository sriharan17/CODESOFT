import React from 'react'
import "./OfferProduct.css"
import headphones from "../assets/headphone.png"
import smartwatch from "../assets/smartwatch.png"
import gamingmouse from "../assets/gaming_mouse.png"


const OfferProduct = ({addToCart}) => {
    const offerProducts = [
        {
            id: 1,
            title: "Headphones",
            price: 19.99,
            image: headphones
        },
        {
            id: 2,
            title: "Smart Watch",
            price: 15.99,
            image: smartwatch
        },
        {
            id: 3,
            title: "Gaming Mouse",
            price: 9.99,
            image: gamingmouse
        }
    ];


  return (
    <div className="offer-products-container">
  {offerProducts.map((item) => (
    <div className="offer-product-card" key={item.id}>
      <img src={item.image} alt={item.title} />
      <h4>{item.title}</h4>
      <p>${item.price}</p>
      
        <button onClick={() => addToCart(item)}>Add to Cart</button>
      
    </div>
   
  ))}
 </div>
  )
}


export default OfferProduct
