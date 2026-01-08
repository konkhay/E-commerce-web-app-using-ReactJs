import React from "react";
import { Link } from "react-router-dom";


const SignUp = () => {
  return (
    <>
      <form
        action="onSubmit"
        className="flex flex-col border p-10 m-10 gap-5 rounded-xl border-blue-500 shadow-lg justify-center items-center"
      >
        <h1 className="text-blue-500 text-center">Sign Up</h1>
         <input
          className="px-24 py-5 border rounded-xl"
          type="text"
          placeholder="Enter Your Name"
        />
        <input
          className="px-24 py-5 border rounded-xl"
          type="email"
          placeholder="Enter Your Email"
        />
        <input
          className="px-24 py-5 border rounded-xl"
          type="password"
          placeholder="Enter Your Password"
        />

        <div className="w-24 h-5 mb-5">
          <button className=" bg-blue-500 text-white rounded-lg">Sign up</button>
        </div>
      </form>
      <div className="flex justify-center items-center gap-3">
        already have an account?
        <Link className="text-blue-400 " to="/login">
          Log In
        </Link>
      </div>
    </>
  );
};

export default SignUp;
