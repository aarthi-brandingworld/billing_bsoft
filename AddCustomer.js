import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../style.css";

function AddCustomer() {

const navigate = useNavigate();

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [mobile,setMobile] = useState("");
const [address,setAddress] = useState("");
const [gst,setGst] = useState("");
const [deliveryName,setDeliveryName] = useState("");
const [deliveryAddress,setDeliveryAddress] = useState("");
const [deliveryGst,setDeliveryGst] = useState("");

const handleSubmit = async(e)=>{

e.preventDefault();

try{

const payload = {
name:name,
email:email,
mobile:mobile,
address:address,
gst_number:gst,
delivery_name:deliveryName,
delivery_address:deliveryAddress,
delivery_gst_number:deliveryGst
};

await API.post("customer/create/",payload);

alert("Customer created successfully");

navigate("/customers");

}catch(err){

console.log(err);
alert("Error creating customer");

}

}

return(

<div className="customer-page">

<div className="form-card">

<h2>Create Customer</h2>

<form className="customer-form" onSubmit={handleSubmit}>

<div className="form-group">
<label>Name *</label>

<input
type="text"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

</div>

<div className="form-group">
<label>Email address</label>

<input
type="email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

</div>

<div className="form-group">
<label>Mobile number</label>

<input
type="text"
value={mobile}
onChange={(e)=>setMobile(e.target.value)}
/>

</div>

<div className="form-group">
<label>Address</label>

<textarea
rows="2"
value={address}
onChange={(e)=>setAddress(e.target.value)}
></textarea>

</div>

<div className="form-group">
<label>GST Number</label>

<input
type="text"
value={gst}
onChange={(e)=>setGst(e.target.value)}
/>

</div>

<h3 className="delivery-title">
Customer Delivery Address
</h3>

<div className="form-group">
<label>Delivery Name *</label>

<input
type="text"
value={deliveryName}
onChange={(e)=>setDeliveryName(e.target.value)}
required
/>

</div>

<div className="form-group">
<label>Delivery address</label>

<input
type="text"
value={deliveryAddress}
onChange={(e)=>setDeliveryAddress(e.target.value)}
/>

</div>

<div className="form-group">
<label>Delivery GST number</label>

<input
type="text"
value={deliveryGst}
onChange={(e)=>setDeliveryGst(e.target.value)}
/>

</div>

<div className="form-buttons">

<button type="submit" className="submit-btn">
Submit
</button>

<button
type="button"
className="cancel-btn"
onClick={()=>navigate("/customers")}
>
Cancel
</button>

</div>

</form>

</div>

</div>

)

}

export default AddCustomer;