import React from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

function Suppliers(){

return(

<div className="customer-page">

<div className="customer-header">

<h3>Suppliers</h3>

<div className="customer-actions">

<input className="search-box" placeholder="Search"/>

<button className="add-btn">
<FaPlus/> Add Supplier
</button>

</div>

</div>

<div className="table-container">

<table className="customer-table">

<thead>

<tr>

<th>Name</th>
<th>Email</th>
<th>Mobile</th>
<th>Address</th>
<th>Tax(%)</th>
<th>Created</th>
<th>Updated</th>
<th>Edit</th>

</tr>

</thead>

<tbody>

<tr>

<td>bwsoftchennainugambakkam</td>
<td>admin@gmail.com</td>
<td>1234567891</td>
<td>chennai nugambakkam</td>
<td>5</td>
<td>admin - 10/10/2024</td>
<td>admin - 10/10/2024</td>

<td>

<FaEdit className="edit-icon"/>
<FaTrash className="delete-icon"/>

</td>

</tr>

</tbody>

</table>

</div>

</div>

)

}

export default Suppliers