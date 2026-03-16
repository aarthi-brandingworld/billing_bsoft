import React, { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa";
import API from "../services/api";
import "../style.css";

function SalesReport(){

const [sales,setSales] = useState([]);
const [search,setSearch] = useState("");

useEffect(()=>{
fetchSales();
},[]);


const fetchSales = async ()=>{

try{

const res = await API.get("salesDataView/");

const data = res.data.results || res.data;

setSales(data);

}catch(err){

console.log("Sales report error:",err);

}

};


return(

<div className="customer-page">

<h2>Sales Report</h2>


{/* FILTER SECTION */}

<div className="report-filter">

<select className="select-input">
<option>Choose Outlet</option>
</select>

<select className="select-input">
<option>Choose Paid By</option>
</select>

<input type="date"/>

<input type="date"/>

<button
className="submit-btn"
onClick={fetchSales}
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

<th>Sale ID</th>
<th>Date & Time</th>
<th>Payment method</th>
<th>Outlet</th>
<th>Customer</th>
<th>Total Quantity</th>
<th>Sub Total (INR)</th>
<th>Tax (INR)</th>
<th>Grand Total (INR)</th>
<th>Discount (INR)</th>

</tr>

</thead>

<tbody>

{sales.length===0 ? (

<tr>

<td colSpan="10" style={{textAlign:"center"}}>
No Records Found
</td>

</tr>

) : (

sales
.filter(s =>
JSON.stringify(s).toLowerCase().includes(search.toLowerCase())
)
.map((sale)=>(
<tr key={sale.id}>

<td>{sale.id}</td>

<td>{sale.created_at || "-"}</td>

<td>{sale.payment_method || "-"}</td>

<td>{sale.outlet?.name || sale.outlet || "-"}</td>

<td>{sale.customer?.name || sale.customer || "-"}</td>

<td>{sale.total_items || 0}</td>

<td>{sale.subtotal || 0}</td>

<td>{sale.tax || 0}</td>

<td>{sale.grand_total || 0}</td>

<td>{sale.discount_total || 0}</td>

</tr>
))

)}

</tbody>

</table>

</div>

</div>

)

}

export default SalesReport