import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import axios from "axios";

const Home = ({AddCart, addCart}) => {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    axios.get("https://api.escuelajs.co/api/v1/products").then((response) => {
      setProducts(response.data);
      console.log(response.data);
    });
  }, []);
    
  return (
    <>
      <Header addCart={addCart} />
      <div className="flex flex-row flex-wrap gap-5 justify-center items-center">
        {products.map((product) => {
          return (
            <div
              key={product.id}
              className=" flex items-center rounded justify-center gap-3 w-64 mt-3 border  "
            >
              <div>
                <img
                  src={product.images[0]}
                  alt="phtoto"
                  className="w-64 h-70 object-cover rounded"
                />
                <h2>{product.title}</h2>
                {/* <h2>{product.description}</h2> */}
                <h2>${product.price}</h2>
                <div className="flex items-center">
                  <button onClick={AddCart} className="bg-blue-500 px-5 py-3 w-full mx-5 rounded-2xl my-2 text-white">
                    Buy
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Home;
