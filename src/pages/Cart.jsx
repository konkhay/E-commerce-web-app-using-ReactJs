import React from 'react'

const Cart = ({cartItems, totalPrice}) => {
  return (
   
    <div>
      {cartItems.map((product) => {
          return (
            <div key={product.id}>
              <h2>name -{product.name}</h2>

              <h2> this is total price{totalPrice}</h2>
              <h2> this is quantity -{product.quantity}</h2>
            </div>
          );
        })}
   </div>
  )
}

export default Cart
