import React, { useState } from 'react'
import { toast } from 'react-toastify'
import "./UseEffectTask1.css"
const UseEffectTask1 = () => {
    const[product,setProduct]=useState([])
    const fdata=async () => {
        try {
            const response=await fetch("https://fakestoreapi.com/products")
            const data=await response.json()
            setProduct(data)
        } catch (error){
            toast.error("Failed to load the data.please try again later",{position:"top-center"})
        }
    }
  return (
   <div className="container">
      <h2>Product Section</h2>
      <button onClick={fdata}>Fetch Data</button>
       <div>{
        loading? <div className="load">
           <Atom  color="#cc4231" size="medium" text="loading..." textColor="#000" />
        </div>:
           <div className="card-container">
       {productData.map((product) => (
  <div key={product.id}>
    <h3>{product.title}</h3>
    <img src={product.image} alt={product.title} width={150} />
    <p>₹ {product.price}</p>
    <p>{product.category}</p>
     {/* <button onClick={()=>deleteProduct(product.id)}>Delete</button> */}
  </div>
))}
      </div>
        } </div> 
      
    </div>
  )
}

export default UseEffectTask1
