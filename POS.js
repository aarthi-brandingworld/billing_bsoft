import React, { useEffect, useState } from "react";
import API from "../services/api";
import AddCustomer from "./AddCustomer";
import "../style.css";

function POS() {

const [items,setItems] = useState([]);
const [products,setProducts] = useState([]);
const [search,setSearch] = useState("");
const [showCustomer,setShowCustomer] = useState(false);

const [sgst,setSgst] = useState(0);
const [cgst,setCgst] = useState(0);
const [igst,setIgst] = useState(0);
const [discount,setDiscount] = useState(0);

useEffect(()=>{
fetchProducts();
},[]);


const fetchProducts = async () => {

try{

const res = await API.get("productlist/");
const data = res.data.results || res.data;

setProducts(data);

}catch(err){
console.log("Product fetch error",err);
}

};


const addItem = (product)=>{

const exist = items.find(i=>i.id===product.id);

if(exist){

setItems(items.map(i =>
i.id===product.id
? {...i, qty:i.qty+1}
: i
));

}else{

setItems([...items,{
id:product.id,
name:product.name,
price:product.retail_price || 0,
qty:1
}]);

}

};


const updateQty = (id,qty)=>{

setItems(items.map(i =>
i.id===id
? {...i, qty:Number(qty)}
: i
));

};


const removeItem = (id)=>{
setItems(items.filter(i=>i.id!==id));
};


const totalItems = items.reduce((a,b)=>a+b.qty,0);

const subtotal = items.reduce((a,b)=>a+(b.price*b.qty),0);

const tax =
subtotal*(sgst/100)+
subtotal*(cgst/100)+
subtotal*(igst/100);

const discountValue = subtotal*(discount/100);

const grandTotal = subtotal+tax-discountValue;


const handlePayment = async () => {

if(items.length===0){
alert("Add products first");
return;
}

try{

const payload = {

subtotal: subtotal,

discount_total: discountValue,

discount_percentage: discount,

grand_total: grandTotal,

total_items: totalItems,

customer_id: 1,

outlet_id: 1,

payment_id: 1,

created_by: 1

};

await API.post("create_order/",payload);

alert("Payment Successful");

setItems([]);

}catch(err){

console.log("Payment error:",err.response?.data);

alert("Payment Failed");

}

};


return (

<div className="customer-page">


{/* ADD CUSTOMER */}

<div className="pos-header">

<button
className="pos-add-customer"
onClick={()=>setShowCustomer(true)}
>

+ Add Customer

</button>

</div>



{/* SEARCH */}

<div className="pos-search">

<input
placeholder="Scan your barcode"
/>

<span>OR</span>

<input
placeholder="Search by product name"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<button className="hold-btn">
Opened Hold
</button>

<button className="change-btn">
Change outlet
</button>

</div>



{/* PRODUCT BUTTONS */}

<div className="product-buttons">

{products
.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()))
.map(p=>(

<button
key={p.id}
className="product-btn"
onClick={()=>addItem(p)}
>

{p.name}

</button>

))}

</div>



{/* PRODUCT TABLE */}

<div className="pos-table">

<table>

<thead>

<tr>
<th>Product Name</th>
<th>HSN Code</th>
<th>Qty</th>
<th>Price</th>
<th>Total Price</th>
<th>X</th>
</tr>

</thead>

<tbody>

{items.length===0 && (

<tr>
<td colSpan="6" style={{textAlign:"center"}}>
No items
</td>
</tr>

)}

{items.map(i=>(

<tr key={i.id}>

<td>{i.name}</td>

<td>-</td>

<td>

<input
type="number"
value={i.qty}
onChange={(e)=>updateQty(i.id,e.target.value)}
style={{width:"60px"}}
/>

</td>

<td>{i.price}</td>

<td>{i.price*i.qty}</td>

<td>

<button
className="delete-btn"
onClick={()=>removeItem(i.id)}
>
X
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>



{/* TOTAL SECTION */}

<div className="pos-total">

<div className="pos-row">

<span>Total Items :</span>
<span>{totalItems}</span>

</div>


<div className="pos-row">

<span>Total :</span>
<span>{subtotal}</span>

</div>



<div className="pos-tax">

<div>

<label>SGST (%) :</label>

<input
value={sgst}
onChange={(e)=>setSgst(e.target.value)}
/>

</div>


<div>

<label>CGST (%) :</label>

<input
value={cgst}
onChange={(e)=>setCgst(e.target.value)}
/>

</div>


<div>

<label>IGST (%) :</label>

<input
value={igst}
onChange={(e)=>setIgst(e.target.value)}
/>

</div>


<div>

<label>Discount (%) :</label>

<input
value={discount}
onChange={(e)=>setDiscount(e.target.value)}
/>

</div>

</div>



<div className="pos-payable">

<span>Total Payable :</span>

<span>{grandTotal.toFixed(2)}</span>

</div>

</div>



{/* ACTION BUTTONS */}

<div className="pos-buttons">

<button
className="cancel-btn"
onClick={()=>setItems([])}
>

Cancel

</button>


<button className="hold-main">

Hold

</button>


<button
className="pay-btn"
onClick={handlePayment}
>

Make Payment

</button>

</div>



{/* CUSTOMER POPUP */}

{showCustomer && (

<div className="modal-overlay">

<div className="modal-content">

<button
className="modal-close"
onClick={()=>setShowCustomer(false)}
>
X
</button>

<AddCustomer/>

</div>

</div>

)}


</div>

);

}

export default POS;