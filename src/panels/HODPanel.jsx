

import React, { useState, useEffect } from 'react';

const HODPanel = ({ apiUrl }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const [projRes, usersRes] = await Promise.all([
        fetch(`${apiUrl}/projects`),
        fetch(`${apiUrl}/users`)
      ]);
      
      const data = await projRes.json();
      const usersData = await usersRes.json();

      const projectsWithEmail = data.map(p => {
        const user = usersData.find(u => u.id === p.studentId);
        return { 
          ...p, 
          email: user ? (user.email || user.StudentEmail || user.inchargeEmail) : 'Unknown' 
        };
      });

      setProjects(projectsWithEmail);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching projects:", err);
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (projectId, newStatus, isOverride = false) => {
    let comments = isOverride ? 'HOD Override: Approved' : 'Approved by HOD';
    
    if (newStatus === 'Rejected') {
      const reason = prompt("Please enter the reason for rejection:");
      if (!reason) return;
      comments = `HOD Rejection: ${reason}`;
    }

    const res = await fetch(`${apiUrl}/projects/${projectId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        status: newStatus, 
        hodOverride: isOverride,
        comments: comments,
        finalDecisionBy: 'HOD'
      })
    });

    if (res.ok) {
      alert(`Project status updated to ${newStatus}`);
      fetchProjects();
    }
  };

  if (loading) return <p className="p-10 text-center font-bold">Loading Project Data...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen w-full font-sans">
      <header className="mb-8">
        <h2 className="text-3xl font-extrabold text-blue-900">HOD Decision Control Center</h2>
        <p className="text-gray-600">Review, Approve, or Override In-Charge decisions.</p>
      </header>

      {/* --- SECTION 1: ACTION REQUIRED (Projects handled by In-Charge) --- */}
      <section className="mb-12">
        <h3 className="text-xl font-bold mb-4 text-orange-600 flex items-center">
          <span className="mr-2">📝</span> Decisions Pending HOD Finalization
        </h3>
        <div className="grid gap-6">
          {projects.filter(p => p.status === 'Rejected' || (p.status === 'Approved' && !p.hodOverride)).map(project => (
            <div key={project.id} className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500 flex flex-col md:flex-row justify-between items-center">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <h4 className="text-lg font-bold text-gray-800 mr-3">{project.title}</h4>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${project.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    In-Charge: {project.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-2">Student: <span className="font-medium text-blue-600">{project.email}</span></p>
                <div className="bg-gray-50 p-3 rounded text-sm italic text-gray-600">
                  " {project.rejectionReason || project.comments || "No specific In-charge feedback provided."} "
                </div>
              </div>

              <div className="mt-4 md:mt-0 md:ml-6 flex gap-2">
                <button 
                  onClick={() => handleUpdateStatus(project.id, 'Approved', project.status === 'Rejected')}
                  className="statusrefres bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition shadow-md"
                >
                  {project.status === 'Rejected' ? 'Override & Approve' : 'Confirm Approval'}
                </button>
                <button 
                  onClick={() => handleUpdateStatus(project.id, 'Rejected')}
                  className= " facultyButton2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition shadow-md"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- SECTION 2: MASTER LIST (All Projects) --- */}
      <section>
        <h3 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">📦 All System Projects</h3>
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="p-4">Project Title</th>
                <th className="p-4">Student</th>
                <th className="p-4">Current Status</th>
                <th className="p-4">In-Charge</th>
                <th className="p-4 text-center">Final HOD Action</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(project => (
                <tr key={project.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 font-medium">{project.title}</td>
                  <td className="p-4 text-sm">{project.email}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      project.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-500">{project.inchargeEmail || "N/A"}</td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => handleUpdateStatus(project.id, project.status === 'Approved' ? 'Rejected' : 'Approved', true)}
                      className="text-blue-600 hover:underline text-sm font-bold"
                    >
                      Flip Status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default HODPanel;