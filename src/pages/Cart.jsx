import React from "react";

const Cart = ({ cartItems, totalPrice }) => {
  // const [quantity, setQuantity] = useState(0);
  // const increase = () => {
  //   setQuantity((pre) => pre + 1);
  // };
  // const decrease = () => {
  //   setQuantity((pre) => pre - 1);
  // };
  return (
    <>
      <div className="mt-5 flex flex-row flex-wrap gap-5 justify-center items-center">
        {cartItems.length > 0 &&
          cartItems.map((product) => {
            return (
              <div
                className="flex flex-col rounded-xl h-105 border w-64 "
                key={product.id}
              >
                <div>
                  <img
                    src={product.images}
                    alt="phtoto"
                    className="w-full h-64 object-cover rounded-t-xl"
                  />
                  <h2 className="title-text">{product.title}</h2>

                  <h2 className="title-text">prirc: ${product.price}</h2>
                  <h2 className="title-text"> Quantity:{product.quantity}</h2>
                </div>
              </div>
            );
          })}
      </div>
      <div className="my-16">
        <hr className="w-2/3 mx-auto border-gray-400" />

        <h1 className="text-center text-3xl font-bold text-blue-500 mt-6">
          {cartItems.length > 0 && `Total price is $ ${totalPrice}`}
        </h1>
      </div>
      <div>
        {cartItems.length === 0 && <h2 className="font-bold text-2xl text-center">
          your cart is empty. Please add some products to your cart.
        </h2>}
      </div>
    </>
  );
};

export default Cart;
