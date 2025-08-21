"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { useRouter } from "next/navigation";


const initialState = {
  title: "",
  price: 0,
  description: "",
  category: "",
  image: "",
};

const EditProduct = () => {
  const { slug } = useParams();
  const [formData, setFormData] = useState(initialState);
  const router= useRouter()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/products/${slug}`);
        setFormData(res.data);
      } catch (err) {
        console.error("Failed to fetch product:", err);
      }
    };
    if (slug) fetchProduct();
  }, [slug]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:8080/products/${slug}`, formData);
      alert("Product updated successfully!");
      router.push("/product"); // ✅ redirect after update
    } catch (err) {
      console.error("Error updating product:", err);
    }
  };

  return (
    <div className="edit-container">
      <h1>Edit Product</h1>
      <div className="edit-content">
      <div className="edit-image-preview">
  <img src={formData?.image || ""} alt={formData.title} />
  <p>Image Preview</p>
</div>
        <form className="edit-form" onSubmit={handleSubmit}>
          <label>
            Title:
            <input type="text" name="title" value={formData.title} onChange={handleChange} />
          </label>
          <label>
            Price:
            <input type="number" name="price" step="0.01" value={formData.price} onChange={handleChange} />
          </label>
          <label>
            Category:
            <input type="text" name="category" value={formData.category} onChange={handleChange} />
          </label>
          <label>
            Description:
            <textarea name="description" rows="4" value={formData.description} onChange={handleChange} />
          </label>
          <button type="submit">Save Changes</button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
