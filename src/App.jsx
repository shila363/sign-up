import { useState } from "react";
import { GrGoogle } from "react-icons/gr";
import { FaGithub } from "react-icons/fa";

function App() {
  return (
    <>
      {/* Full Page Center */}
      <div className="flex justify-center items-center h-[100vh]">

        {/* Card */}
        <div className="card w-[400px] m-5 p-6 shadow-lg shadow-blue-200">

          {/* Header Section */}
          <div className="card-header">
            <h2 className="text-[20px] font-bold tracking-[2px] uppercase flex justify-center [100%]">
              Sign Up</h2>
            <span className="text-sm text-[#777] leading-none flex justify-center">Sign up fast and start your journey.</span>
          </div>
          <div>
            <div className="card-body mt-5">

              {/* Form Start */}
              <form action="">

                {/* Email Field */}
                <label className="text-sm font-light capitalize" htmlFor="email">user email</label>
                <input
                  className="w-[100%] border-2 p-2 rounded-lg mt-1 border-[#777] focus:outline-none" 
                  type="email"
                  placeholder="enter your email"/>
                
                {/* Password Field */}
                <div className="mt-2">
                  <label className="text-sm font-light capitalize" htmlFor="password">password</label>
                  <input
                    className="w-[100%] border-2 p-2 rounded-lg mt-1 border-[#777] focus:outline-none" 
                    type="password"
                    placeholder="enter your password"/>
                </div>

                {/* Submit Button */}
                <button className="bg-blue-500 mt-4 py-2 px-3 rounded cursor-pointertext-text-white w-[100%] hover:bg-transparent hover:outline-[#777] hover:text-[#000]">
                  Sign Up
                </button>

                {/* Already Registered Text */}
                <p className="text-center py-2 text-sm text-[#777]">
                  already registered?
                  <a href="#" className="text-blue-500">Login</a>
                </p>

                {/* Social Login Icons */}
                <div className="icon mt-3 flex justify-center gap-2 mt-2">
                  <p className="text-sm text-[#777]">Sing with :</p>
                  <button type="button"><GrGoogle /></button>
                  <button type="button"><FaGithub /></button>
                </div>
              </form>
              {/* Form End */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;