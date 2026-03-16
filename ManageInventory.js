import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../style.css";

function ManageInventory() {

  const navigate = useNavigate();
  const [inventory,setInventory] = useState([]);

  useEffect(()=>{
    fetchInventory();
  },[]);

  const fetchInventory = async () => {

    try {

      const res = await API.get("inventorylist/");

      const data = res.data.results || res.data;

      console.log("Inventory data:",data);

      setInventory(data);

    } catch (err) {

      console.log("Inventory fetch error:",err);

    }

  };

  const deleteInventory = async (id) => {

    if(!window.confirm("Delete this inventory item?")) return;

    try {

      await API.delete(`inventory/delete/${id}/`);

      alert("Inventory deleted");

      fetchInventory();

    } catch (err) {

      console.log("Delete error:",err);

    }

  };

  return (

  <div className="customer-page">

  <div className="customer-header">

  <h3>Inventory</h3>

  <div className="customer-actions">

  <input className="search-box" placeholder="Search"/>

  <button
  className="add-btn"
  onClick={()=>navigate("/add-inventory")}
  >
  <FaPlus/> Add Inventory
  </button>

  </div>

  </div>

  <div className="table-container">

  <table className="customer-table">

  <thead>

  <tr>
  <th>Product Name</th>
  <th>Outlet Name</th>
  <th>Quantity</th>
  <th>Actions</th>
  </tr>

  </thead>

  <tbody>

  {inventory.length===0 ? (

  <tr>
  <td colSpan="4" style={{textAlign:"center"}}>
  No inventory found
  </td>
  </tr>

  ) : (

  inventory.map((item)=>(
  <tr key={item.id}>

  {/* product */}
  <td>
  {item.product_name ||
   item.product?.name ||
   item.product ||
   "-"}
  </td>

  {/* outlet */}
  <td>
  {item.outlet_name ||
   item.outlet?.name ||
   item.outlet ||
   "-"}
  </td>

  {/* quantity */}
  <td>
  {item.quantity || item.qty || 0}
  </td>

  <td className="actions">

  <FaEdit className="edit-icon"/>

  <FaTrash
  className="delete-icon"
  onClick={()=>deleteInventory(item.id)}
  />

  </td>

  </tr>
  ))

  )}

  </tbody>

  </table>

  </div>

  <div className="table-footer">

  <div>Items per page: <b>10</b></div>

  <div>{inventory.length} items</div>

  </div>

  </div>

  );

}

export default ManageInventory;