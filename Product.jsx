import React from "react";
import "./Product.css";
import { useState,useEffect} from "react";
import axios from "axios";



const Product = ({ addToCart }) => {

  const [products, setProducts] = useState([]);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?limit=600")
      .then((response) => {
        setProducts(response.data.products);
        
      })
      .catch((error) => console.error(error));
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearchTerm = product.title
      .toLowerCase()      .includes(searchTerm.toLowerCase());
    const matchesCategory = category ? product.category === category : true;
    return matchesSearchTerm && matchesCategory;
  });

  const message = () => {
    alert("Product added to cart!");
  };






  return (
    <div className="product-container">
      
       <div className="filtersection">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="smartphones">Smartphones</option>
          <option value="laptops">Laptops</option>
          <option value="fragrances">Fragrances</option>
          <option value="skincare">Skincare</option>
          <option value="groceries">Groceries</option>
          <option value="home-decoration">Home Decoration</option>
        </select>
       </div>
<div className="products">
   {filteredProducts.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.thumbnail} alt={item.title} />
          <h3>{item.title}</h3>
          <p>${item.price.toFixed(2)}</p>
          <button onClick={()=>{
            addToCart(item);
            message();
          }}>Add to Cart</button>
        </div>
      ))}
      
    </div>
    </div>
  )
}

export default Product