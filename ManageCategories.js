import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../style.css";

function ManageCategories() {

  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  const getCategories = async () => {
    try {

      const res = await API.get("categorylist/");

      const data = res.data.results || res.data;

      setCategories(data);

    } catch (err) {

      console.log("Fetch error:", err);

    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  const deleteCategory = async (id) => {

    if (!window.confirm("Delete this category?")) return;

    try {

      await API.delete(`category/delete/${id}/`);

      alert("Category deleted");

      getCategories();

    } catch (err) {

      console.log("Delete error:", err);

    }
  };

  const updateCategory = async (id) => {

    const newName = prompt("Enter new category name");

    if (!newName) return;

    try {

      await API.put(`category/update/${id}/`, {
        name: newName
      });

      alert("Category updated");

      getCategories();

    } catch (err) {

      console.log("Update error:", err);

    }
  };

  return (
    <div className="customer-page">

      <div className="customer-header">

        <h3>Categories</h3>

        <div className="customer-actions">

          <input className="search-box" placeholder="Search"/>

          <button
            className="add-btn"
            onClick={() => navigate("/add-category")}
          >
            <FaPlus/> Add Category
          </button>

        </div>

      </div>

      <div className="table-container">

        <table className="customer-table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Created</th>
              <th>Updated</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {categories.length === 0 ? (

              <tr>
                <td colSpan="5" style={{ textAlign:"center" }}>
                  No categories found
                </td>
              </tr>

            ) : (

              categories.map((cat) => (

<tr key={cat.id}>

<td>{cat.name}</td>

<td>{cat.status ? "Active" : "Inactive"}</td>

<td>{cat.created_by?.username}</td>

<td>{cat.updated_at || "-"}</td>

<td className="actions">

<FaEdit
className="edit-icon"
onClick={() => updateCategory(cat.id)}
/>

<FaTrash
className="delete-icon"
onClick={() => deleteCategory(cat.id)}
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
        <div>{categories.length} items</div>
      </div>

    </div>
  );
}

export default ManageCategories;