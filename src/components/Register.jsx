import React, { useState } from 'react';

const Register = ({ onBackToLogin, apiUrl }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Student' // Default for self-registration
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    
    // Check if user already exists (use lowercase for case-insensitive check)
    const checkRes = await fetch(`${apiUrl}/users?email=${formData.email.toLowerCase()}`);
    const existing = await checkRes.json();

    if (existing.length > 0) {
      alert("Email already registered!");
      return;
    }

    // Save new user - convert email to lowercase for consistency
    const res = await fetch(`${apiUrl}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({...formData, email: formData.email.toLowerCase()})
    });

    if (res.ok) {
      alert("Registration Successful! Please Login.");
      onBackToLogin();
    }
  };

  return (
    <div className="login-container h-screen w-screen bg-blue-200 flex flex-col text-center p-5">
      <h2 className='text-4xl font-black font-extrabold'>Student Registration</h2>
      <div className='text-center flex justify-around p-8 border-2 w-fit m-auto mt-10 bg-bule-200 rounded-3xl shadow-lg'>
        <form className="login-form  flex flex-col space-y-5 items-center justify-center gap-5 p-10" onSubmit={handleRegister}>
        <input type="text" placeholder="Full Name" required className='border-2 rounded-2xl space-y-5 p-2 w-90' 
          onChange={e => setFormData({...formData, name: e.target.value})} />
        <input type="email" placeholder="College Email" required className='border-2 rounded-2xl space-y-5 p-2 w-90'
          onChange={e => setFormData({...formData, email: e.target.value})} />
        <input type="password" placeholder="Create Password" required className='border-2 rounded-2xl space-y-5 p-2 w-90'
          onChange={e => setFormData({...formData, password: e.target.value})} />
        
        <button type="submit" className="loginBUtton2 w-60">Register</button>
        <p className="toggle-text text-2xl">
          Already have an account? <span onClick={onBackToLogin} className='text-blue-600'>Login here</span>
        </p>
      </form>
      </div>
    </div>
  );
};

export default Register;