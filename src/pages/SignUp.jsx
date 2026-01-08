import React from 'react'
import { Link } from "react-router-dom";

import Login from "./Login";
const SignUp = () => {
   
  return (
   <>
     <div className="">
       {/* <form action=""> */}
       <h1>Log in</h1>
        <input type="text" />
        <input type="password" />
        <Link to="/login">Sign Up</Link>
        <h2>this is Sign up pages</h2>

       {/* </form> */}
      </div>
   </>
  )
}

export default SignUp
