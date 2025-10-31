// import axios from 'axios';
// import React, { useState } from 'react'

// function Login() {
//   const [loginForm, setLoginForm] = useState({
//     email:"",
//     password:"",
//   });

//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setLoginForm((old) => ({...old,[name]: value}));
//   };

//   const login = (e) => {
//     e.preventDefault();

//     axios.post('http://localhost:8000/login',{email:loginForm.email,password:loginForm.password})
//     .then((response) => {
//       if(response.data){
//         alert('Login Successfully Completed')
//       }else{
//         alert('Invalid Credientials')
//       }
//     })

//     .catch((error) => alert('Something went wrong'));
    
//   };
//   return (
//     <div>
//       <form onSubmit={login}>
//         <label>Email</label>
//         <input 
//         type='email'
//         name='email'
//         value={loginForm.email}
//         onChange={inputHandler}
//         className='border'
//         />

//         <br/>
//         <br/>

//         <label>Password</label>
//         <input
//         type='text'
//         name='password'
//         value={loginForm.password}
//         onChange={inputHandler}
//         className='border'
//         />

//         <br/>
//         <br/>
//         <button type='submit' className='border'>Login</button>
//       </form>
     
//     </div>
//   );
// }

// export default Login


import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setLoginForm((old) => ({ ...old, [name]: value }));
  };

  const login = (e) => {
    e.preventDefault();

    axios
      .post('http://localhost:8000/login', {
        email: loginForm.email,
        password: loginForm.password,
      })
      .then((response) => {
        if (response.data) {
          navigate("/dashboard");
        } else {
          alert('Invalid Credentials');
        }
      })
      .catch((error) => alert('Something went wrong'));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-200 to-indigo-300">
      <div className="bg-white shadow-2xl rounded-2xl px-10 py-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          Login
        </h2>
        <form onSubmit={login} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={loginForm.email}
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
              value={loginForm.password}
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
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-5 text-sm">
          Don’t have an account?{' '}
          <a href="/register" className="text-indigo-600 font-semibold hover:underline">
            Register here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;

