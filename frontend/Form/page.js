"use client"

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import "./AuthForm.css";

import { useTheme } from "../context/ThemeContext";


export default function AuthForm() {
  const { isDark, toggleTheme } = useTheme();
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let res;
      if (isLogin) {
        res = await axios.post("http://localhost:5000/api/users/login", {
          email: formData.email,
          password: formData.password,
        
        });
      
        router.push("/")
      } else {

        

        res = await axios.post("http://localhost:5000/api/users/signup", {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          
        });
        toggleTheme();
      
       
     router.push("/")
      
    }
      
    } catch (error) {
      console.log("Error:", error.message);
      alert("Error: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div> 
    {
      isDark  ? null:
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLogin ? "Login to Your Account" : "Create Your Account"}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        <p className="toggle-text">
          {isLogin ? "New to the platform?" : "Already have an account?"}{" "}
          <span className="toggle-btn" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>

      
}
        </div>
  );
}