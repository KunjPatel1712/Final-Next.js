"use client";
import PrivatePage from "@/componets/Privatepage";
import axios from "axios";
import Link from "next/link";
import React, { useState, useEffect } from "react";

export default function ProductAll() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:8080/products"); 
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <PrivatePage>
    <div className="product-container">
      <h1>Product List</h1>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <Link href={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />
            </Link>
            <div className="product-info">
              <h2 className="product-title">{product.title}</h2>
              <p className="product-price">${product.price}</p>
              <p className="product-category">{product.category}</p>
              <p className="product-description">{product.description}</p>
              <div>
                <button className="delete" onClick={() => handleDelete(product.id)}>Delete</button>
                <div>
                <Link href={`/edit/${product.id}`}>
                  <button className="edit" on>Edit</button>
                </Link>
                  </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </PrivatePage>
  );
}
