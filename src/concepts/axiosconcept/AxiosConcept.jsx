import axios from 'axios'
import React, { useEffect, useState } from 'react'
// Axios is a library . It is used to handle the API/http request in front-end.
// third party library used to handle https requets in front end .
const AxiosConcept = () => {
  const [products, setProducts] = useState([]);

  const fdata = async () => {
    const { data } = await axios.get("https://fakestoreapi.com/products");
    console.log(data);
    setProducts(data);
  };

  useEffect(() => {
    fdata();
  }, []);

  return (
    <div>
      AxiosConcept

      {
        products.length === 0 ? (
          <h1>Loading...</h1>
        ) : (
          products.map((ele, index) => (
            <div key={index}>
              <h3>{ele.title}</h3>
              
            </div>
          ))
        )
      }
    </div>
  );
};

export default AxiosConcept
