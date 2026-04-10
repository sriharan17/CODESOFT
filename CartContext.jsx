import React from 'react'
import './CartContext.css'


const CartContext = ({ cart, SetCart }) => {
    const totalPrice = cart.reduce((total, item) => total + item.price  * item.quantity, 0);

  const increaseCounter = (id) => {
    // Implement logic to increase quantity of the item in the cart 
    SetCart(prevcart => prevcart.map(item => item.id === id ? {...item, quantity: item.quantity + 1} : item))

  };


  const decreaseCounter = (id) => {
    // Implement logic to decrease quantity of the item in the cart
    SetCart(prevcart => prevcart.map(item => item.id === id ? {...item, quantity: item.quantity - 1} : item))    
  }
  const handlepayment = () => {
    const options = {
      key: "rzp_test_1DP5mmOlF5G5ag", // Enter the Key ID generated from the Dashboard
      amount: totalPrice * 100, // Amount is in paise
      currency: "INR",
      name: "ACCESSO",
      description: "Payment for your order",
      handler: function (response) {
        alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: "vignesh",
        email: "vigneshkumar@gmail.com",
        contact: "9999999999"
      },
      theme:{
        color:"#3399cc"
      }
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };


  return (
    <div className='CartContext'>
        <h2>Cart Page </h2>
        <div className='body'>
        {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : ( cart .map((item, index) => (
        <div key={index} className="cart-item">
            <img src={item.thumbnail} alt={item.title} style={{ width: '150px', height: '150px' }}  />
          <h3 >{item.title} </h3>
          <p>${item.price.toFixed(2)} </p>
          <button onClick={() => increaseCounter(item.id)} >+</button>
          <span>{item.quantity || 1}</span>
          <button onClick={() => decreaseCounter(item.id)}>-</button>
        </div>
      )))}
          <div className='total'>
          <h3  >
            Total Price: ${totalPrice.toFixed(2)}
          </h3>
          <button onClick={handlepayment} >PAY NOW</button>
          </div>
         
        </div>
      
      
    </div>
  )
}

export default CartContext