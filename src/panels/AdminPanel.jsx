import React, { useState, useEffect } from 'react';

const AdminPanel = ({ apiUrl }) => {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'Student' });

  useEffect(() => {
    fetch(`${apiUrl}/users`).then(res => res.json()).then(data => setUsers(data));
  }, []);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if(!newUser.name || !newUser.email|| !newUser.password) {
      alert("Please fill all fields")
      return;
    }

    const emailExists = users.some(u => u.email === newUser.email)
    if(emailExists) {
      alert("Email already exists!")
      return;
    }

    const res = await fetch(`${apiUrl}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    });
    
    if (res.ok) {
      alert("User Created!");
      setUsers([...users, await res.json()]);
    }
  };

  return (
    <div className="panel admin-panel bg-blue-300 p-4 rounded gap-5 text-center h-screen w-200 shadow-md">
      <h2 className='p-5 text-2xl'>Admin Control: User Management</h2>
      <form onSubmit={handleCreateUser} className='flex gap-5 text-center p-5 ml-auto flex-col'>
        <input className='border-2 space-y-5 p-2 rounded-2xl w-100 ' type="text" placeholder="Full Name" onChange={e => setNewUser({...newUser, name: e.target.value})} />
        <input className='border-2 space-y-5 p-2 rounded-2xl w-100' type="email" placeholder="Email" onChange={e => setNewUser({...newUser, email: e.target.value})} />
        <input className='border-2 space-y-5 p-2 rounded-2xl w-100' type="password" placeholder="Password" onChange={e => setNewUser({...newUser, password: e.target.value})} />
        <select className='border-2 space-y-5 p-2 rounded-2xl w-100' onChange={e => setNewUser({...newUser, role: e.target.value})}>
          <option value="Student">Student</option>
          <option value="Internal Guide">Internal Guide</option>
          <option value="Project In-charge">Project In-charge</option>
          <option value="HOD">HOD</option>
        </select>
        <button className='w-40 text-center ml-30' type="submit">Create User</button>
      </form>
    </div>
  );
};
export default AdminPanel;