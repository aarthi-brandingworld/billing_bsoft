import React from "react";
import { FaShoppingCart, FaStore, FaUsers, FaChartBar, FaCogs, FaTh } from "react-icons/fa";
import "./dashboard.css";

function Dashboard() {

return (

<div className="dashboard-container">

{/* Top Cards */}

<div className="dashboard-cards">

<div className="card">
<FaTh className="icon"/>
<h3>Point of Sales</h3>
</div>

<div className="card">
<FaShoppingCart className="icon"/>
<h3>Sales</h3>
</div>

<div className="card">
<FaChartBar className="icon"/>
<h3>Reports</h3>
</div>

<div className="card">
<FaStore className="icon"/>
<h3>Outlets</h3>
</div>

<div className="card">
<FaUsers className="icon"/>
<h3>Users</h3>
</div>

<div className="card">
<FaCogs className="icon"/>
<h3>System Setting</h3>
</div>

</div>


{/* Chart Section */}

<div className="chart-card">

<h2>Monthly Sales by Outlet</h2>

<div className="export-buttons">

<button>JPG</button>
<button>JPEG</button>
<button>PNG</button>

</div>

<div className="chart-area">
Chart will appear here
</div>

</div>

</div>

);

}

export default Dashboard;