import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../style.css";
// import { useNavigate } from "react-router-dom";

// const navigate = useNavigate();

// alert("Category added successfully");
// navigate("/manage-categories");

function AddCategory() {

  const [name, setName] = useState("");
  const [status, setStatus] = useState("Active");

  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const payload = {
      name: name,
      status: status === "Active",
      branch_id: "1"
    };

    await API.post("category/create/", payload);

    alert("Category added successfully");

    setName("");
    setStatus("Active");

    // redirect to manage categories page
    navigate("/manage-category");

  } catch (error) {
    console.log(error.response?.data);
    alert("Failed to add category");
  }
};
  return (
    <div className="customer-page">

      <div className="form-card">

        <h2>Create Category</h2>

        <form className="customer-form" onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Category name *</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

          </div>

          <div className="form-group">

            <label>Status *</label>

            <select
              className="select-input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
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
  );
}

export default AddCategory;