import React from "react";

const Home = ({ addItemToCart, products }) => {
  return (
    <>
      <div className="flex flex-row flex-wrap gap-5 justify-center items-center">
        {products.map((product) => {
          return (
            <div
              key={product.id}
              className=" flex items-center rounded justify-center gap-3 w-64 mt-3 border    "
            >
              <div>
                <img
                  src={product.images[0]}
                  alt="phtoto"
                  className="w-64 h-70 object-cover rounded "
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
