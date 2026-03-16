import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../style.css";

function AddProduct(){

const navigate = useNavigate();

const [categories,setCategories] = useState([]);
const [name,setName] = useState("");
const [code,setCode] = useState("");
const [purchase,setPurchase] = useState("");
const [retail,setRetail] = useState("");
const [status,setStatus] = useState("Active");
const [category,setCategory] = useState("");

useEffect(()=>{

fetchCategories();

},[])

const fetchCategories = async()=>{

try{

const res = await API.get("categorylist/");
setCategories(res.data);

}catch(err){

console.log(err);

}

}

const handleSubmit = async(e)=>{

e.preventDefault();

try{

const payload = {
name:name,
code:code,
category:category,
purchase_price:purchase,
retail_price:retail,
status: status==="Active"
};

await API.post("product/create/",payload);

alert("Product added successfully");

navigate("/manage-products");

}catch(err){

console.log(err);
alert("Error adding product");

}

}

return(

<div className="customer-page">

<div className="form-card">

<h2>Create Product</h2>

<form className="customer-form" onSubmit={handleSubmit}>

<div className="form-group">

<label>Select Category *</label>

<select
className="select-input"
value={category}
onChange={(e)=>setCategory(e.target.value)}
required
>

<option value="">Select Category</option>

{categories.map((c)=>(
<option key={c.id} value={c.id}>
{c.name}
</option>
))}

</select>

</div>

<div className="form-group">
<label>Product name *</label>

<input
type="text"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

</div>

<div className="form-group">

<label>Product Code *</label>

<input
type="text"
value={code}
onChange={(e)=>setCode(e.target.value)}
required
/>

</div>

<div className="form-group">

<label>Purchase Price *</label>

<input
type="number"
value={purchase}
onChange={(e)=>setPurchase(e.target.value)}
required
/>

</div>

<div className="form-group">

<label>Retail Price *</label>

<input
type="number"
value={retail}
onChange={(e)=>setRetail(e.target.value)}
required
/>

</div>

<div className="form-group">

<label>Status *</label>

<select
className="select-input"
value={status}
onChange={(e)=>setStatus(e.target.value)}
>

<option value="Active">Active</option>
<option value="Inactive">Inactive</option>

</select>

</div>

<div className="form-buttons">

<button type="submit" className="submit-btn">
Submit
</button>

</div>

</form>

</div>

</div>

)

}

export default AddProduct;