import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import roomimg from "./assets/hotelroom.jpg";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    gmail: "",
    password: "",
  });

  const handleInput = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // localStorage se signup wale users nikalo
    const users = JSON.parse(localStorage.getItem("user")) || [];

    const alreadyUser = users.find(
      (user) => user.gmail.toLowerCase() === form.gmail.toLowerCase()
    );

    if (!alreadyUser) {
      alert("Please Signup First");
      return;
    }

    if (alreadyUser.password !== form.password) {
      alert("Invalid Password");
      return;
    }

    // ✅ loggedInUser save karo — Home.jsx isse padhega
    localStorage.setItem("loggedInUser", JSON.stringify(alreadyUser));

    alert("Login Successfully");
    navigate("/");
  };

  return (
    <div
      className="relative min-h-screen flex justify-center items-center bg-cover bg-center px-4"
      style={{ backgroundImage: `url(${roomimg})` }}
    >
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 border border-white/30 text-white px-4 py-1.5 rounded text-xs bg-white/10 backdrop-blur hover:bg-white/20 transition"
      >
        ← Back
      </button>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 rounded-3xl
          bg-white/10 backdrop-blur-lg
          border border-white/20 shadow-2xl
          flex flex-col items-center gap-6"
      >
        <h1 className="text-4xl font-bold text-center text-white mb-3">
          Access Your Space
        </h1>

        <p className="text-center text-gray-200 mb-8">
          Login to continue
        </p>

        <input
          type="email"
          name="gmail"
          placeholder="Enter Email"
          value={form.gmail}
          onChange={handleInput}
          className="w-[80%] p-3 rounded-xl
            bg-white/20 text-white
            placeholder-gray-200
            border border-white/20
            outline-none h-[40px]
            focus:border-cyan-400"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleInput}
          className="w-[80%] p-3 rounded-xl
            bg-white/20 text-white
            placeholder-gray-200
            border border-white/20
            outline-none h-[40px]
            focus:border-cyan-400"
        />

        <button
          type="submit"
          className="w-[80%] mt-2 py-3 rounded-xl
            bg-gradient-to-r from-blue-500 to-cyan-500
            text-white font-semibold
            hover:scale-105 transition duration-300"
        >
          Login
        </button>

        <div className="text-center text-white">Or continue with</div>

        <button
          type="button"
          className="w-[80%] py-3 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
        >
          Continue with Google
        </button>

        <button
          type="button"
          className="w-[80%] py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Continue with Facebook
        </button>

        <p className="text-center text-white mt-2">
          Don't have an account?
          <Link to="/signup" className="ml-2 text-cyan-300 hover:text-cyan-100">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;