import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";
import "../style.css";

function Sidebar() {

const [openMenu,setOpenMenu] = useState(null);

const toggleMenu = (menu) => {
setOpenMenu(openMenu === menu ? null : menu);
};

return (

<div className="sidebar">

<Link to="/dashboard" className="menu-item">
🏠 Dashboard
</Link>

{/* CATEGORY */}

<div className="menu-parent" onClick={()=>toggleMenu("category")}>

<span>📂 Category</span>

{openMenu === "category" ? <FaChevronDown/> : <FaChevronRight/>}

</div>

{openMenu === "category" && (

<div className="submenu">

<Link to="/manage-category">Manage Categories</Link>

<Link to="/add-category">Add Category</Link>

</div>

)}

{/* PRODUCTS */}

<div className="menu-parent" onClick={()=>toggleMenu("products")}>

<span>📦 Products</span>

{openMenu === "products" ? <FaChevronDown/> : <FaChevronRight/>}

</div>

{openMenu === "products" && (

<div className="submenu">

<Link to="/manage-products">Manage Products</Link>

<Link to="/add-product">Add Product</Link>

<Link to="/product-labels">All Product Labels</Link>

</div>

)}

{/* CUSTOMERS */}

<div className="menu-parent" onClick={()=>toggleMenu("customers")}>

<span>👥 Customers</span>

{openMenu === "customers" ? <FaChevronDown/> : <FaChevronRight/>}

</div>

{openMenu === "customers" && (

<div className="submenu">

<Link to="/customers">Manage Customers</Link>

<Link to="/add-customer">Add Customer</Link>

</div>

)}

{/* INVENTORY */}

<div className="menu-parent" onClick={()=>toggleMenu("inventory")}>

<span>🏪 Inventory</span>

{openMenu === "inventory" ? <FaChevronDown/> : <FaChevronRight/>}

</div>

{openMenu === "inventory" && (

<div className="submenu">

<Link to="/manage-inventory">Manage Inventory</Link>

<Link to="/add-inventory">Add Inventory</Link>

</div>

)}

{/* POS */}

<Link to="/pos" className="menu-item">
🛒 POS
</Link>

{/* REPORTS */}

<div className="menu-parent" onClick={()=>toggleMenu("reports")}>

<span>📊 Reports</span>

{openMenu === "reports" ? <FaChevronDown/> : <FaChevronRight/>}

</div>

{openMenu === "reports" && (

<div className="submenu">

<Link to="/sales-report">Sales Report</Link>

<Link to="/return-orders">Return Orders</Link>

</div>

)}

{/* SETTINGS */}

<div className="menu-parent" onClick={()=>toggleMenu("settings")}>

<span>⚙ Settings</span>

{openMenu === "settings" ? <FaChevronDown/> : <FaChevronRight/>}

</div>

{openMenu === "settings" && (

<div className="submenu">

<Link to="/outlets">Outlets</Link>

<Link to="/users">Users</Link>

<Link to="/suppliers">Suppliers</Link>

<Link to="/payment-methods">Payment Methods</Link>

<Link to="/system-settings">System Setting</Link>

</div>

)}

</div>

);

}

export default Sidebar;