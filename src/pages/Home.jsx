import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import axios from "axios";

const Home = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios.get("https://api.escuelajs.co/api/v1/products").then((response) => {
      setProducts(response.data);
      console.log(response.data);
    });
  }, []);

  return (
    <>
      <Header />
      <div className="flex flex-row flex-wrap gap-3">
        {products.map((product) => {
          return (
            <div
              key={product.id}
              className=" flex items-center gap-3 w-64 mt-3 border  "
            >
              <div>
                <img
                  src={product.images[0]}
                  alt="phtoto"
                  className="w-40 h-50 object-cover rounded"
                />
                <h2>{product.title}</h2>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Home;
