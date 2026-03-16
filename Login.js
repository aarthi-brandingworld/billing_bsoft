import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";
import logo from "../assets/logo.jpeg";


function Login() {

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleLogin = async (e) => {

e.preventDefault();

try {

const response = await axios.post(
"https://bwsoft.in/api/admin/login/",
{
email: email,
password: password
}
);

console.log(response.data);

// store token or user info
localStorage.setItem("access", response.data.accessToken);
localStorage.setItem("refresh", response.data.refreshToken);navigate("/dashboard");

} catch (error) {

alert("Invalid Email or Password");

}

};

return (

<div className="login-page">

<div className="login-card">

<h2>Rudra Hotel - Account Access</h2>

<img src={logo} alt="logo" className="login-logo" />

<form onSubmit={handleLogin}>

<div className="input-group">

<label>Email *</label>

<input
type="email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

</div>

<div className="input-group">

<label>Password *</label>

<input
type="password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

</div>

<button type="submit" className="login-btn">
Login
</button>

</form>

</div>

</div>

);

}

export default Login;