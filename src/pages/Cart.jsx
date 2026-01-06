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
      <div className="flex flex-row flex-wrap gap-5 justify-center items-center">
        {cartItems.length > 0 &&
          cartItems.map((product) => {
            return (
              <div
                className="flex  items-center rounded justify-center gap-3 w-64 mt-3 border"
                key={product.id}
              >
                <div>
                  <img
                    src={product.images}
                    alt="phtoto"
                    className="w-64 h-70 object-cover rounded"
                  />
                  <h2 className="title-text">{product.title}</h2>
                 
                  <h2 className="title-text">prirc: ${product.price}</h2>
                  <h2 className="title-text"> Quantity:{product.quantity}</h2>
                  
                </div>
              </div>
            );
          })}
      
      </div>
        <div className="mt-10">
          <h1 className="text-center text-blue-400!">total price is ${cartItems.length >0&& totalPrice}</h1>
        </div>
    </>
  );
};

export default Cart;
