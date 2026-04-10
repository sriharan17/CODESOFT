import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Product from './Pages/Product'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import {Routes,Route} from 'react-router-dom'
import CartContext from './Context/CartContext'
import { useState } from 'react'




const App = () => {
 const [cart,setCart] = useState([]);
 const addToCart = (product) => {
  setCart((prevCart) =>[...prevCart, {...product, quantity: 1}]);
 }

  return (
  
    
   
   
      <div>
      <Navbar cart={cart} length={cart.length}/>     
        
        <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/product' element={<Product addToCart={addToCart}/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/cart' element={<CartContext cart={cart} SetCart={setCart} />} />
        </Routes>

      
    
      </div>
      
      
    
    
  )
}

export default App