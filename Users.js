import React from "react";
import { FaEye, FaEdit, FaTrash, FaPlus } from "react-icons/fa";

function Users(){

return(

<div className="customer-page">

<div className="customer-header">

<h3>Users</h3>

<div className="customer-actions">

<input className="search-box" placeholder="Search"/>

<button className="add-btn">
<FaPlus/> Add User
</button>

</div>

</div>

<div className="table-container">

<table className="customer-table">

<thead>

<tr>

<th>Email Address</th>
<th>Username</th>
<th>Mobile</th>
<th>Outlet</th>
<th>First name</th>
<th>Last name</th>
<th>Status</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

<tr>

<td>user@gmail.com</td>
<td>user</td>
<td>9876543131</td>
<td>user</td>
<td>user</td>
<td>user</td>
<td>Active</td>

<td>

<FaEye/>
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

export default Users