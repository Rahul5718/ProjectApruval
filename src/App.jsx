import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import AdminPanel from "./panels/AdminPanel";
import StudentPanel from "./panels/StudentPanel";
import FacultyPanel from "./panels/FacultyPanel";
import HODPanel from "./panels/HODPanel";
import LandingPage from "./components/LandingPage";
import "./App.css";

const API_URL = "http://localhost:5000";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate(); // This is essential for jumping to /dashboard

  const handleLogout = () => {
    setCurrentUser(null);
    navigate("/"); // Send user back to landing on logout
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    navigate("/dashboard"); // THIS is what triggers the move to the HOD panel
  };

  return (
    <div className="app-layout bg-blue-200 min-h-screen w-screen">
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<LandingPage onGetStarted={() => navigate("/login")} />} />
        
        <Route path="/login" element={
          <Login 
            onLogin={handleLoginSuccess} 
            apiUrl={API_URL} 
            onShowRegister={() => navigate("/register")} 
          />
        } />
        
        <Route path="/register" element={
          <Register onBackToLogin={() => navigate("/login")} apiUrl={API_URL} />
        } />

        {/* PROTECTED DASHBOARD ROUTE */}
        <Route path="/dashboard" element={
          !currentUser ? <Navigate to="/login" /> : (
            <div className="flex flex-col md:flex-row min-h-screen">
              {/* Sidebar */}
              <aside className="sidebar bg-blue-400 p-4  md:w-100 flex flex-col items-center gap-5">
                <h3 className="text-3xl font-bold">Project Portal</h3>
                <p className="text-xl">Welcome, <strong>{currentUser.name}</strong></p>
                <p className="role-tag bg-blue-700 text-white px-4 py-1 rounded-full">{currentUser.role}</p>
                <button onClick={handleLogout} className="logout-btn p-2 rounded mt-auto w-50 text-white">Logout</button>
              </aside>

              {/* Main Content Area */}
              <main className="main-content flex-1 p-6">
                {currentUser.role === 'Admin' && <AdminPanel apiUrl={API_URL} />}
                {currentUser.role === 'Student' && <StudentPanel apiUrl={API_URL} studentId={currentUser.id} />}
                {currentUser.role === 'Project In-charge' && <FacultyPanel apiUrl={API_URL} role={currentUser.role} />}
                {currentUser.role === 'HOD' && <HODPanel apiUrl={API_URL} />}
              </main>
            </div>
          )
        } />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;