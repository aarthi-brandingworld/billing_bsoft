import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../style.css";

function ManageProducts(){

const navigate = useNavigate();

const [products,setProducts] = useState([]);

useEffect(()=>{
fetchProducts();
},[])

const fetchProducts = async()=>{

try{

const res = await API.get("productlist/");
setProducts(res.data);

}catch(err){

console.log(err);

}

}

const deleteProduct = async(id)=>{

if(!window.confirm("Delete this product?")) return;

try{

await API.delete(`product/delete/${id}/`);

alert("Product deleted");

fetchProducts();

}catch(err){

console.log(err);

}

}

return(

<div className="customer-page">

<div className="customer-header">

<h3>Products</h3>

<div className="customer-actions">

<input className="search-box" placeholder="Search"/>

<button
className="add-btn"
onClick={()=>navigate("/add-product")}
>

<FaPlus/> Add Product

</button>

</div>

</div>

<div className="table-container">

<table className="customer-table">

<thead>

<tr>

<th>Name</th>
<th>Product Code</th>
<th>Category</th>
<th>Purchase</th>
<th>Retail</th>
<th>Status</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

{products.length===0 ?(

<tr>
<td colSpan="7" style={{textAlign:"center"}}>
No products found
</td>
</tr>

):(products.map((p)=>(

<tr key={p.id}>

<td>{p.name}</td>

<td>{p.code}</td>

<td>{p.category?.name}</td>

<td>{p.purchase_price}</td>

<td>{p.retail_price}</td>

<td>{p.status ? "Active":"Inactive"}</td>

<td className="actions">

<FaEdit className="edit-icon"/>

<FaTrash
className="delete-icon"
onClick={()=>deleteProduct(p.id)}
/>

</td>

</tr>

)))}

</tbody>

</table>

</div>

</div>

)

}

export default ManageProducts;