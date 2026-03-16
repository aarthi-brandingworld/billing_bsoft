import React from "react";
import Barcode from "react-barcode";
import "../style.css";

function ProductLabels(){

const products=["ID","DO","PO","PL","OM","HB"]

return(

<div className="customer-page">

<div className="form-card">

<h2 style={{textAlign:"center"}}>Print Product Labels</h2>

<p style={{textAlign:"center"}}>
Please use barcode Label Printer to print this page!
</p>

<div style={{textAlign:"right",marginBottom:"20px"}}>

<button className="submit-btn">
Print
</button>

</div>

<div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"40px"}}>

{products.map((code,i)=>(
<div key={i} style={{textAlign:"center"}}>

<Barcode value={code}/>

<div style={{marginTop:"10px"}}>{code}</div>

</div>
))}

</div>

</div>

</div>

)

}

export default ProductLabels;