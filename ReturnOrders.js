import React, { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa";
import API from "../services/api";
import "../style.css";

function ReturnOrders(){

const [orders,setOrders] = useState([]);
const [search,setSearch] = useState("");

/* load return orders */

useEffect(()=>{
fetchReturnOrders();
},[]);

const fetchReturnOrders = async ()=>{

try{

const res = await API.get("getReturnOrders/");

const data = res.data.results || res.data;

setOrders(data);

}catch(err){

console.log("Return order error:",err);

}

};

return(

<div className="customer-page">

<h2>Return Orders History</h2>


{/* FILTER SECTION */}

<div className="report-filter">

<select className="select-input">
<option>Outlets</option>
</select>

<select className="select-input">
<option>Refund By</option>
</select>

<select className="select-input">
<option>Refund Status</option>
</select>

<input type="date"/>

<input type="date"/>

<button
className="submit-btn"
onClick={fetchReturnOrders}
>
Get Report
</button>

</div>


{/* SEARCH + EXPORT */}

<div className="customer-header">

<input
className="search-box"
placeholder="Search"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<button className="export-btn">
<FaDownload/> Export to Excel
</button>

</div>


{/* TABLE */}

<div className="table-container">

<table className="customer-table">

<thead>

<tr>

<th>Date & Time</th>
<th>Return ID</th>
<th>Outlet</th>
<th>Customer</th>
<th>Refund method</th>
<th>Refund status</th>
<th>Refund amount(INR)</th>
<th>Sales Id</th>
<th>Remarks</th>

</tr>

</thead>

<tbody>

{orders.length===0 ?(

<tr>
<td colSpan="9" style={{textAlign:"center"}}>
No Records Found
</td>
</tr>

):(

orders
.filter(o =>
JSON.stringify(o).toLowerCase().includes(search.toLowerCase())
)
.map((order)=>(
<tr key={order.id}>

<td>{order.created_at || "-"}</td>

<td>{order.id}</td>

<td>{order.outlet?.name || order.outlet || "-"}</td>

<td>{order.customer?.name || order.customer || "-"}</td>

<td>{order.refund_method || "-"}</td>

<td>{order.refund_status || "-"}</td>

<td>{order.refund_amount || 0}</td>

<td>{order.sales_id || "-"}</td>

<td>{order.remarks || "-"}</td>

</tr>
))

)}

</tbody>

</table>

</div>

</div>

)

}

export default ReturnOrders;