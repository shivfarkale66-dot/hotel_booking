import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import roomimg from "./assets/hotelroom.jpg";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    gmail: "",
    passward: "",
  });

  const handleInput = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  

  const handleSubmit = (e) => {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("user")) || [];

    let alreadyUser = users.find(
      (user) => user.gmail === form.gmail
    );

    if (!alreadyUser) {
      alert("Please Signup First");
      return;
    }

    if (alreadyUser.passward !== form.passward) {
      alert("Invalid Password");
      return;
    }

    alert("Login Successfully");

    localStorage.setItem("isLogin", true);

    navigate("/Home");
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center bg-cover bg-center px-4"
      style={{ backgroundImage: `url(${roomimg})` }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 rounded-3xl
                            bg-white/10 backdrop-blur-lg
                             border border-white/20 shadow-2xl
                               flex flex-col items-center gap-6 h-[600px] flex flex-col items-center"  >
        <h1 className="text-4xl font-bold text-center text-white mb-3">
          Access Your Space
        </h1>

        <p className="text-center text-gray-200 mb-8">
          Login to continue
        </p>

        <div className="flex flex-col gap-6  ">
          <input
            type="email"
            name="gmail"
            placeholder="Enter Email"
            value={form.gmail}
            onChange={handleInput}
            className="w-100 p-3 rounded-xl
             bg-white/20 text-white
                                          placeholder-gray-200
border border-white/20
outline-none h-[40px] mx-auto focus:border-cyan-400"/>

          <input
            type="password"
            name="passward"
            placeholder="Enter Password"
            value={form.passward}
            onChange={handleInput}
            className="w-100% p-3 rounded-xl
bg-white/20 text-white
placeholder-gray-200
border border-white/20
outline-none h-[40px]
mx-auto
focus:border-cyan-400"
          />
        </div>

        <button
          type="submit"
          className="w-[80%] mt-6 py-3 rounded-xl
          bg-gradient-to-r from-blue-500 to-cyan-500
          text-white font-semibold
          hover:scale-105 transition duration-300"
        >
          Login
        </button>

        <div className="my-6 text-center text-white">
          Or continue with
        </div>

        <button
          type="button"
          className="w-[80%] mx-auto py-3 rounded-xl bg-red-500 text-white mb-4"
        >
          Continue with Google
        </button>

        <button
          type="button"
          className="w-[80%] mx-auto py-3 rounded-xl bg-blue-600 text-white"
        >
          Continue with Facebook
        </button>

        <p className="text-center text-white mt-6">
          Don't have an account?
          <Link
            to="/"
            className="ml-2 text-cyan-300 hover:text-cyan-100"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;