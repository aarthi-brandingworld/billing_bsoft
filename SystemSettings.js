import React from "react";

function SystemSettings(){

return(

<div className="customer-page">

<div className="form-card">

<h2>Update System Settings</h2>

<form className="customer-form">

<div className="form-group">

<label>Website name *</label>

<input defaultValue="Rudra Hotel"/>

</div>


<div className="form-group">

<label>Logo</label>

<input type="file"/>

</div>


<div className="form-buttons">

<button className="submit-btn">
Update
</button>

<button className="cancel-btn">
Cancel
</button>

</div>

</form>

</div>

</div>

)

}

export default SystemSettings