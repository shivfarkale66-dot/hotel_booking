import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import bagimg from "./assets/regi.jpg";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    gmail: "",
    number: "",
    passward: "",
    conpassward: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = (e) => {
    e.preventDefault();

    if (
      !form.username ||
      !form.gmail ||
      !form.number ||
      !form.passward ||
      !form.conpassward
    ) {
      alert("Please fill all fields");
      return;
    }

    if (form.passward !== form.conpassward) {
      alert("Passwords do not match");
      return;
    }

    let users = JSON.parse(localStorage.getItem("user")) || [];

   const alreadyUser = users.find(
  (user) => user.gmail.toLowerCase() === form.gmail.toLowerCase()
);

    if (alreadyUser) {
      alert("User already exists");
      return;
    }

    users.push(form);
    localStorage.setItem("user", JSON.stringify(users));

    alert("Signup Successful");

    setForm({
      username: "",
      gmail: "",
      number: "",
      passward: "",
      conpassward: "",
    });

    navigate("/login");
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center bg-cover bg-center px-4"
      style={{
        backgroundImage: `url(${bagimg})`,
      }}
    >
      <form
        onSubmit={submit}
        className="w-full max-w-md p-8 rounded-3xl
  bg-white/10 backdrop-blur-lg
  border border-white/20 shadow-2xl
  flex flex-col items-center h-[600px] gap-6 "  >
        <h1 className="text-4xl font-bold text-center text-white mb-2">
          Welcome
        </h1>

        <p className="text-center text-gray-200 mb-8">
          Create your account
        </p>

        <input
          type="text"
          name="username"
          placeholder="Enter Username"
          value={form.username}
          onChange={handleChange}
          className="w-[80%] p-3 mb-4 rounded-xl
          bg-white/20 text-white
          placeholder-gray-200
          border border-white/20
          outline-none h-[40px] ml-[30px] 
          focus:border-cyan-400"
        />

        <input
          type="email"
          name="gmail"
          placeholder="Enter Email"
          value={form.gmail}
          onChange={handleChange}
          className="w-[80%]  p-3 mb-4 rounded-xl
          bg-white/20 text-white
          placeholder-gray-200
          border border-white/20
          outline-none h-[40px]
          focus:border-cyan-400"
        />

        <input
          type="tel"
          name="number"
          placeholder="Enter Phone Number"
          value={form.number}
          onChange={handleChange}
          className="w-[80%]  p-3 mb-4 rounded-xl
          bg-white/20 text-white
          placeholder-gray-200
          border border-white/20
          outline-none h-[40px]
          focus:border-cyan-400"
        />

        <input
          type="password"
          name="passward"
          placeholder="Enter Password"
          value={form.passward}
          onChange={handleChange}
          className="w-[80%]  p-3 mb-4 rounded-xl
          bg-white/20 text-white
          placeholder-gray-200
          border border-white/20
          outline-none h-[40px]
          focus:border-cyan-400"
        />

        <input
          type="password"
          name="conpassward"
          placeholder="Confirm Password"
          value={form.conpassward}
          onChange={handleChange}
          className="w-[80%]  p-3 mb-5 rounded-xl
          bg-white/20 text-white
          placeholder-gray-200
          border border-white/20
          outline-none h-[40px]
          focus:border-cyan-400"
        />

        <label className="flex items-center gap-2 text-white text-sm mb-5">
          <input type="checkbox" required />
          I accept Terms & Conditions
        </label>

        <button
          type="submit"
          className="w-[80%]  py-3 rounded-xl
          bg-gradient-to-r from-blue-500 to-cyan-500
          text-white font-semibold
          hover:scale-105
          transition duration-300"
        >
          Sign Up
        </button>

        <p className="text-center text-white mt-5">
          Already have an account?
          <Link
            to="/login"
            className="ml-2 text-cyan-300 hover:text-cyan-100"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;