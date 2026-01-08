import React from "react";

const Home = ({ addItemToCart, products }) => {
  return (
    <>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-10">
        {products.length>0 && products.map((product) => {
          return (
            <div
              key={product.id}
              className=" w-64 h-110 border rounded-xl flex flex-col  "
            >
              <div>
                <img
                  src={product.images[0]}
                  alt="phtoto"
                  className="h-64 w-full object-cover rounded-t-xl "
                />
                <h2 className="title-text ">{product.title}</h2>
                {/* <h2>{product.description}</h2> */}
                <h2 className="title-text">price: ${product.price}</h2>
                <div className="flex items-center">
                  <button
                    onClick={() => addItemToCart(product)}
                    className="button"
                  >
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
