import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../style.css";

function AddInventory() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [outlets, setOutlets] = useState([]);

  const [product, setProduct] = useState("");
  const [outlet, setOutlet] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    fetchProducts();
    fetchOutlets();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("productlist/");
      const data = res.data.results || res.data;
      setProducts(data);
    } catch (err) {
      console.log("Product fetch error:", err);
    }
  };

  const fetchOutlets = async () => {
    try {
      const res = await API.get("outletlist/");
      const data = res.data.results || res.data;
      setOutlets(data);
    } catch (err) {
      console.log("Outlet fetch error:", err);
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const payload = {
      product_id: Number(product),
      outlet_id: Number(outlet),
      quantity: Number(quantity)
    };

    console.log("Sending payload:", payload);

    await API.post("inventory/create/", payload);

    alert("Inventory created successfully");

    navigate("/manage-inventory");

  } catch (err) {

    console.log("Inventory error:", err.response?.data);

    alert("Error creating inventory");

  }
};

  return (
    <div className="customer-page">

      <div className="form-card">

        <h2>Create Inventory</h2>

        <form className="customer-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Select Product *</label>

            <select
              className="select-input"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              required
            >
              <option value="">Select Product</option>

              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Select Outlet *</label>

            <select
              className="select-input"
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              required
            >
              <option value="">Select Outlet</option>

              {outlets.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Quantity *</label>

            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
          </div>

          <div className="form-buttons">

            <button type="submit" className="submit-btn">
              Submit
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/manage-inventory")}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddInventory;