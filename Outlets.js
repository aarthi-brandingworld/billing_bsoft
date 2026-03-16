import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import API from "../services/api";
import "../style.css";

function Outlets(){

const [outlets,setOutlets] = useState([]);
const [search,setSearch] = useState("");

const [showForm,setShowForm] = useState(false);
const [editId,setEditId] = useState(null);

const [name,setName] = useState("");
const [address,setAddress] = useState("");
const [contact,setContact] = useState("");
const [status,setStatus] = useState(true);
const [footer,setFooter] = useState("");

useEffect(()=>{
fetchOutlets();
},[]);


const fetchOutlets = async ()=>{

try{

const res = await API.get("outletlist/");
const data = res.data.results || res.data;

setOutlets(data);

}catch(err){

console.log(err);

}

};


const handleSubmit = async (e)=>{

e.preventDefault();

try{

const payload = {
name,
address,
contact,
status,
receipt_footer:footer
};

if(editId){

await API.put(`outlet/update/${editId}/`,payload);

alert("Outlet updated");

}else{

await API.post("outlet/create/",payload);

alert("Outlet created");

}

setShowForm(false);
setEditId(null);

setName("");
setAddress("");
setContact("");
setFooter("");

fetchOutlets();

}catch(err){

console.log(err.response?.data);

alert("Error saving outlet");

}

};


const deleteOutlet = async(id)=>{

if(!window.confirm("Delete this outlet?")) return;

try{

await API.delete(`outlet/delete/${id}/`);

alert("Outlet deleted");

fetchOutlets();

}catch(err){

console.log(err);

}

};


const editOutlet = (outlet)=>{

setEditId(outlet.id);

setName(outlet.name);
setAddress(outlet.address);
setContact(outlet.contact);
setStatus(outlet.status);
setFooter(outlet.receipt_footer || "");

setShowForm(true);

};


return(

<div className="customer-page">


{showForm ? (

<div className="form-card">

<h2>{editId ? "Update Outlet" : "Create Outlets"}</h2>

<form className="customer-form" onSubmit={handleSubmit}>

<div className="form-group">

<label>Outlet name *</label>

<input
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

</div>


<div className="form-group">

<label>Address *</label>

<textarea
value={address}
onChange={(e)=>setAddress(e.target.value)}
required
/>

</div>


<div className="form-group">

<label>Contact *</label>

<input
value={contact}
onChange={(e)=>setContact(e.target.value)}
required
/>

</div>


<div className="form-group">

<label>Status *</label>

<select
value={status}
onChange={(e)=>setStatus(e.target.value==="true")}
>

<option value="true">Active</option>
<option value="false">Inactive</option>

</select>

</div>


<div className="form-group">

<label>Receipt Footer</label>

<textarea
value={footer}
onChange={(e)=>setFooter(e.target.value)}
placeholder="Type Here..."
/>

</div>


<div className="form-buttons">

<button
type="submit"
className="submit-btn"
>
Submit
</button>

<button
type="button"
className="cancel-btn"
onClick={()=>setShowForm(false)}
>
Cancel
</button>

</div>

</form>

</div>

) : (

<>

<div className="customer-header">

<h3>Outlets</h3>

<div className="customer-actions">

<input
className="search-box"
placeholder="Search"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<button
className="add-btn"
onClick={()=>setShowForm(true)}
>

<FaPlus/> Add Outlet

</button>

</div>

</div>


<div className="table-container">

<table className="customer-table">

<thead>

<tr>

<th>Name</th>
<th>Address</th>
<th>Contact</th>
<th>Status</th>
<th>Created</th>
<th>Updated</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

{outlets.length===0 ? (

<tr>

<td colSpan="7" style={{textAlign:"center"}}>
No Records Found
</td>

</tr>

) : (

outlets
.filter(o =>
JSON.stringify(o).toLowerCase().includes(search.toLowerCase())
)
.map(outlet=>(

<tr key={outlet.id}>

<td>{outlet.name}</td>

<td>{outlet.address}</td>

<td>{outlet.contact}</td>

<td>{outlet.status ? "Active" : "Inactive"}</td>

<td>{outlet.created_by || "-"}</td>

<td>{outlet.updated_at || "-"}</td>

<td>

<FaEdit
className="edit-icon"
onClick={()=>editOutlet(outlet)}
/>

<FaTrash
className="delete-icon"
onClick={()=>deleteOutlet(outlet.id)}
/>

</td>

</tr>

))

)}

</tbody>

</table>

</div>

</>

)}

</div>

)

}

export default Outlets