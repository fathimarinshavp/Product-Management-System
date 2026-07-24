import { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/products",
        product,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.msg);

      setProduct({
        title: "",
        description: "",
        price: "",
        category: "",
      });
    } catch (err) {
      alert(err.response?.data?.msg || "Failed to add product");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
      }}
    >
      <form
        onSubmit={addProduct}
        style={{
          width: "350px",
          padding: "20px",
          border: "1px solid gray",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Add Product</h2>

        <input
          type="text"
          name="title"
          placeholder="Product Title"
          value={product.title}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "10px", boxSizing: "border-box" }}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "10px", boxSizing: "border-box" }}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "10px", boxSizing: "border-box" }}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "15px", boxSizing: "border-box" }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#6d68ef",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;