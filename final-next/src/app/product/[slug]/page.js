"use client";

import axios from "axios";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const DescriptionPage = () => {
  const [productdata, setproductdata] = useState([]);
  const { slug } = useParams();
  const [loading, setLoading] = useState(false)
  const router =useRouter()
  
    const getsingalproduct = async () => {

      setLoading(true)
      try {
       const  res= await axios.get(`http://localhost:8080/products/${slug}`)
       setproductdata(res.data);
       setLoading(false)
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false)
      }
    };

    const handleCart = async () =>{
      const {data}= await axios.get(`http://localhost:8080/cart`)
     
      const  cartitem = data.find((item)=>item.id==slug)
     
      if(cartitem) 
      {
          alert("item is alredyin cart")
      }
      else
      {
        axios.post(" http://localhost:8080/cart",{...productdata, quentity : 1})
        .then((res)=>{
          console.log(res.data)
          alert("item added in cart")
          router.push("/cart")
        })
       .catch((err)=>{
        console.log(err)
        alert("error adding item to cart", err)
       })
      }
    }
  useEffect(()=>{
    getsingalproduct();
  },[])

 

  return loading ?<h1>loading... </h1>: (
    <div className="product-container">
      <h1>{productdata.title}</h1>
      <div className="product-detail">
        <img src={productdata.image} alt={productdata.title} className="product-image" />
        <div className="product-info">
          <p><strong>Price:</strong> ${productdata.price}</p>
          <p><strong>Category:</strong> {productdata.category}</p>
          <p><strong>Description:</strong> {productdata.description}</p>
        </div>
      </div>
      <button onClick={handleCart}>Add To Cart</button>
    </div>

   
  );
};

export default DescriptionPage;
