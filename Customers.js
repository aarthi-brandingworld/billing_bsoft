import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../style.css";

function Customers(){

const navigate = useNavigate();

const [customers,setCustomers] = useState([]);

useEffect(()=>{
fetchCustomers();
},[]);

const fetchCustomers = async()=>{

try{

const res = await API.get("customerlist/");

setCustomers(res.data);

}catch(err){

console.log(err);

}

};

const deleteCustomer = async(id)=>{

if(!window.confirm("Delete this customer?")) return;

try{

await API.delete(`customer/delete/${id}/`);

alert("Customer deleted");

fetchCustomers();

}catch(err){

console.log(err);

}

};

return(

<div className="customer-page">

<div className="customer-header">

<h3>All Customers</h3>

<div className="customer-actions">

<input
className="search-box"
placeholder="Search"
/>

<button
className="add-btn"
onClick={()=>navigate("/add-customer")}
>

<FaPlus/> Add Customer

</button>

</div>

</div>

<div className="table-container">

<table className="customer-table">

<thead>

<tr>

<th>Customer Name</th>
<th>Email address</th>
<th>Mobile number</th>
<th>Created</th>
<th>Updated</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

{customers.length===0 ?(

<tr>
<td colSpan="6" style={{textAlign:"center"}}>
No customers found
</td>
</tr>

):(customers.map((c)=>(

<tr key={c.id}>

<td>{c.name}</td>

<td>{c.email}</td>

<td>{c.mobile}</td>

<td>{c.created_by?.username}</td>

<td>{c.updated_at || "-"}</td>

<td className="actions">

<FaEdit className="edit-icon"/>

<FaTrash
className="delete-icon"
onClick={()=>deleteCustomer(c.id)}
/>

</td>

</tr>

)))}

</tbody>

</table>

</div>

<div className="table-footer">

<div>Items per page: <b>10</b></div>

<div>{customers.length} items</div>

</div>

</div>

)

}

export default Customers;