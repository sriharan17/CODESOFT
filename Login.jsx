import React, { useState } from "react";
import "./Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
const { email, password } = form;
const navigate = useNavigate(); 

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };
  
  const handleLogin = async () => {
    try{
  const res = await axios.post("http://localhost:5000/api/login", {email, password});
  console.log(res.data);
  navigate("/"); 
    }catch(err){
      console.error(err);
    } 
  
  };
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back 👋</h2>
        <p>Login to your account</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" onClick={handleLogin}>
            Login
          </button>
        </form>

        <div className="extra">
          <span>Forgot Password?</span>
          <span>Sign Up</span>
        </div>
      </div>
    </div>
  );
};

export default Login;