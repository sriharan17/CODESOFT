import React from 'react'
import logo  from '../assets/logo.png'
import './Navbar.css'
import {Link} from 'react-router-dom'
import Contact from '../Pages/Contact'
import Home from '../Pages/Home'
import Product from '../Pages/Product'
import cart from '../assets/cart_icon.png'
import Login from '../Pages/Login'


const Navbar = () => {
  return (
    <div className='Navbar'>
        <div className='Nav-head'>
           
            <img src= {logo} className='logo'/>
            <p className='p'> ACCESSO</p>
         <div className='nav-link'>
           <ul>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/product'>Product</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
            <li><Link to='/login'>Login</Link></li>
           </ul>
         </div>
         <div className='cart-link'>
            <img src ={cart} className="cart"/>
            <li><Link to='/cart'>Cart </Link></li>
         </div>
        
        </div>
    </div>
  )
}

export default Navbar