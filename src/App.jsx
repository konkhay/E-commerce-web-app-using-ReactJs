import React,{ useState } from "react";

import { Routes, Route } from "react-router";
import Tricking from './pages/Tricking'
import Orders from './pages/Orders'
import Cart from './pages/Cart'
import Home from "./pages/Home";
const App = () => {
   const [addCart , setAddCart] = useState(0)
  let AddCart = ()=>{
   setAddCart((pre)=>pre+1)
      
    }
  return (
    
    <>
      <Routes>
        <Route index element={<Home addCart={addCart} AddCart={AddCart}/>} />
        <Route path="tricking" element={<Tricking />} />
        <Route path="orders" element={<Orders />} />
        <Route path="cartpages" element={<Cart />} />
      </Routes>
    </>
  );
};

export default App;
