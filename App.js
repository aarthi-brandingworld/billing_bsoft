import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";

import Login from "./pages/Login";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";

import Customers from "./pages/Customers";
import AddCustomer from "./pages/AddCustomer";

import ManageCategories from "./pages/ManageCategories";
import AddCategory from "./pages/AddCategory";

import ManageProducts from "./pages/ManageProducts";
import AddProduct from "./pages/AddProduct";
import ProductLabels from "./pages/ProductLabels";

import ManageInventory from "./pages/ManageInventory";
import AddInventory from "./pages/AddInventory";

import POS from "./pages/POS";

import SalesReport from "./pages/SalesReport";
import ReturnOrders from "./pages/ReturnOrders";

import Outlets from "./pages/Outlets";
import Users from "./pages/Users";
import Suppliers from "./pages/Suppliers";
import SystemSettings from "./pages/SystemSettings";
import PaymentMethods from "./pages/PaymentMethods";

import "./style.css";

function App() {

return (
<BrowserRouter>
<Layout />
</BrowserRouter>
);

}

function Layout() {

const location = useLocation();

const isLoginPage = location.pathname === "/login";

/* Sidebar toggle state */

const [sidebarOpen, setSidebarOpen] = useState(true);

/* Toggle function */

const toggleSidebar = () => {
setSidebarOpen(!sidebarOpen);
};

return (

<>

{/* Navbar */}

{!isLoginPage && <Navbar toggleSidebar={toggleSidebar} />}

<div style={{ display: "flex" }}>

{/* Sidebar */}

{!isLoginPage && sidebarOpen && <Sidebar />}

{/* Main content */}

<div style={{ flex: 1 }}>

<Routes>

<Route path="/" element={<Navigate to="/login" />} />

<Route path="/login" element={<Login />} />

<Route path="/dashboard" element={<Dashboard />} />

{/* Customers */}

<Route path="/customers" element={<Customers />} />
<Route path="/add-customer" element={<AddCustomer />} />

{/* Categories */}

<Route path="/manage-category" element={<ManageCategories />} />
<Route path="/add-category" element={<AddCategory />} />

{/* Products */}

<Route path="/manage-products" element={<ManageProducts />} />
<Route path="/add-product" element={<AddProduct />} />
<Route path="/product-labels" element={<ProductLabels />} />

{/* Inventory */}

<Route path="/manage-inventory" element={<ManageInventory />} />
<Route path="/add-inventory" element={<AddInventory />} />

{/* POS */}

<Route path="/pos" element={<POS />} />

{/* Reports */}

<Route path="/sales-report" element={<SalesReport />} />
<Route path="/return-orders" element={<ReturnOrders />} />

{/* Admin */}

<Route path="/outlets" element={<Outlets />} />
<Route path="/users" element={<Users />} />
<Route path="/suppliers" element={<Suppliers />} />
<Route path="/system-settings" element={<SystemSettings />} />
<Route path="/payment-methods" element={<PaymentMethods />} />

</Routes>

</div>

</div>

</>

);

}

export default App;