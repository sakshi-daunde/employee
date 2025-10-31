// import React from 'react'

// function Register() {
//   return (
//     <div>
//      <h1>This is Register</h1>
      
//     </div>
//   )
// }

// export default Register

import axios from 'axios';
import React, { useState } from 'react';

function Register() {
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setRegisterForm((old) => ({ ...old, [name]: value }));
  };

  const register = (e) => {
    e.preventDefault();

    axios
      .post('http://localhost:8000/register', {
        name: registerForm.name,
        email: registerForm.email,
        password: registerForm.password,
      })
      .then((response) => {
        if (response.data) {
          alert('Registration Successful!');
          setRegisterForm({ name: '', email: '', password: '' });
        } else {
          alert('Registration Failed!');
        }
      })
      // .catch((error) => alert('Something went wrong'));
      .catch((error) => alert(error.message || "Something went wrong"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-200 to-indigo-300">
      <div className="bg-white shadow-2xl rounded-2xl px-10 py-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          Register
        </h2>

        <form onSubmit={register} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
               Name
            </label>
            <input
              type="text"
              name="name"
              value={registerForm.name}
              onChange={inputHandler}
              placeholder="Enter your name"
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
            Register
          </button>
        </form>

        <p className="text-center text-gray-600 mt-5 text-sm">
          Already have an account?{' '}
          <a href="/login" className="text-indigo-600 font-semibold hover:underline">
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;


