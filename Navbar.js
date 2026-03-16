import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaSignOutAlt, FaBars } from "react-icons/fa";
import "../style.css";

function Navbar({ toggleSidebar }) {

const navigate = useNavigate();

const handleLogout = () => {

localStorage.removeItem("access");
localStorage.removeItem("refresh");

navigate("/login");

};

return (

<div className="top-header">

<div className="header-left">

{/* Toggle button */}

<FaBars
className="menu-icon"
onClick={toggleSidebar}
/>

<h2>B Soft Online Billing</h2>

</div>

<div className="header-right">

<FaUserCircle className="user-icon"/>

<span>Welcome Admin</span>

<FaSignOutAlt
className="logout-icon"
onClick={handleLogout}
/>

</div>

</div>

);

}

export default Navbar;