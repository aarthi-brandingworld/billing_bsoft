import React from "react";
import { FaPlus, FaEdit } from "react-icons/fa";

function PaymentMethods(){

return(

<div className="customer-page">

<div className="customer-header">

<h3>Payment Methods</h3>

<div className="customer-actions">

<input className="search-box" placeholder="Search"/>

<button className="add-btn">
<FaPlus/> Add Payment Method
</button>

</div>

</div>

<div className="table-container">

<table className="customer-table">

<thead>

<tr>

<th>Name</th>
<th>Status</th>
<th>Edit</th>

</tr>

</thead>

<tbody>

<tr>
<td>Cash</td>
<td>Active</td>
<td><FaEdit/></td>
</tr>

<tr>
<td>Phone pe</td>
<td>Active</td>
<td><FaEdit/></td>
</tr>

<tr>
<td>Google pay</td>
<td>Active</td>
<td><FaEdit/></td>
</tr>

<tr>
<td>Amazon Pay</td>
<td>Inactive</td>
<td><FaEdit/></td>
</tr>

</tbody>

</table>

</div>

</div>

)

}

export default PaymentMethods