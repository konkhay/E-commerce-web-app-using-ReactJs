import React, { useState, useEffect } from "react";

import { Routes, Route } from "react-router-dom";
import Header from "./layouts/Header";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import axios from "axios";
import SignUp from './pages/SignUp'

const App = () => {
  const [products, setProducts] = useState([]);
  const productApi = "https://api.escuelajs.co/api/v1/products";

  const [cartItems, setCartItems] = useState([]);

  let addItemToCart = (product) => {
    let item = {
      id: product.id,
      title: product.title,
      images: product.images[0],
      price: product.price,
      quantity: 1,
      order: false,
    };
    if (cartItems.find((cartItem) => cartItem.id === item.id)) {
      setCartItems(
        cartItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCartItems([...cartItems, item]);
    }
  };

  useEffect(() => {
    axios.get(productApi).then((response) => {
      setProducts(response.data);
    }).catch(error => {
      console.log(error);
    });

  }, []);

  //for cartpage
  // const [cart, setCart] = useState([]);
  //for total count display on Header
  const totalCount = cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
  //for checkout the total price
  const totalPrice = cartItems.reduce((totaldollar, item) => {
    return totaldollar + item.quantity * item.price;
  }, 0);
  
  return (
    <>
      <Header cartItems={cartItems} addCart={totalCount} />
      <Routes>
        <Route
          index
          element={
            <Home
              totalCount={totalCount}
              addItemToCart={addItemToCart}
              products={products}
            />
          }
        />
        <Route path="Login" element={<Login />} />
        <Route path="orders" element={<Orders />} />
        <Route
          path="cartpages"
          element={<Cart cartItems={cartItems} totalPrice={totalPrice} />}
        />
        <Route path="signup" element={<SignUp />} />
        
       
      </Routes>
    </>
  );
};

export default App;
