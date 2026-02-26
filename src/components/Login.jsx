import React, { useState } from 'react';

const Login = ({ onLogin, apiUrl,onShowRegister }) => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const Homepage=()=>{
    window.location.href="/";
  }

  const handleLogin = async (e) => {
  e.preventDefault();
  setError(''); // Clear old errors

  try {
    // We fetch users where BOTH email and password match
    // Convert email to lowercase for case-insensitive matching
    const response = await fetch(`${apiUrl}/users?email=${credentials.email.toLowerCase()}&password=${credentials.password}`);
    
    if (!response.ok) throw new Error("Server not responding");

    const users = await response.json();

    if (users.length > 0) {
      console.log("Login Success:", users[0]);
      onLogin(users[0]); // This sends the user to App.js
    } else {
      setError('Invalid Email or Password. Please try again.');
    }
  } catch (err) {
    setError('Could not connect to the database server.');
    console.error("Login Error:", err);
  }
  };
  return (
    <div className="login-container h-screen w-screen bg-blue-200 flex flex-col text-center p-5">
      <h2 className='text-4xl font-black font-extrabold'>College Intranet Login</h2>
      <div className='text-center flex justify-around p-8 border-2 w-fit m-auto mt-10 bg-bule-200 rounded-3xl shadow-lg'>
        <form className="login-form flex flex-col space-y-5 items-center justify-center gap-5 p-10 " onSubmit={handleLogin}>
        
        {error && <p className="error-msg">{error}</p>}
        <input 
        className='border-2 w-70 rounded-2xl p-2 space-x-2'
          type="email" 
          placeholder="College Email" 
          onChange={(e) => setCredentials({...credentials, email: e.target.value})} 
          required 
        />
        <input 
        className='border-2 w-70 rounded-2xl p-2 space-x-2'
          type="password" 
          placeholder="Password" 
          onChange={(e) => setCredentials({...credentials, password: e.target.value})} 
          required 
        />
        <button type="submit" className=' loginBUtton2  px-4 py-2 rounded-2xl w-50'>Login</button>
        <p>Don't have an account?</p>
        <div className="register-link flex justify-between gap-5">
        {/* When clicked, this calls setView('register') in App.js */}
        <button type="button" className='loginBUtton2' onClick={onShowRegister}>
          Register as a Student
        </button>
        <button type="button" className='loginBUtton2' onClick={Homepage}>Go back</button>
      </div>
      </form
      >
      </div>

    </div>
  );
};

export default Login;