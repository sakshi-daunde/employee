import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EmployeeProfile() {
  const { id } = useParams();
  const navigate=useNavigate();

  const [registerForm, setRegisterForm] = useState({
    id: "0",
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:8000/getById?id=${id}`)
        .then((response) => {
          setRegisterForm(response.data);
        })
        .catch((error) => {
          alert(error.message || "Something went wrong");
        });
    }
  }, [id]);

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setRegisterForm((old) => ({ ...old, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put("http://localhost:8000/update", registerForm)
      .then((response) => {
        if (response.data === true) {
          alert("Employee updated successfully!");
        } else {
          alert("update");
          navigate('/dashboard')
        }
      })
      .catch((error) => alert(error.message || "Something went wrong"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-200 to-indigo-300">
      <div className="bg-white shadow-2xl rounded-2xl px-10 py-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          Update Employee
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">ID</label>
            <input
              type="number"
              name="id"
              value={registerForm.id}
              onChange={inputHandler}
              readOnly
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none bg-gray-100 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={registerForm.name}
              onChange={inputHandler}
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={registerForm.email}
              onChange={inputHandler}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={registerForm.password}
              onChange={inputHandler}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-xl font-semibold hover:bg-indigo-700 transition duration-300"
          >
            Update
          </button>
        </form>

        <p className="text-center text-gray-600 mt-5 text-sm">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

export default EmployeeProfile;
