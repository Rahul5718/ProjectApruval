import { useEffect, useState } from "react";

// Added currentUser to props so we know WHO is reviewing
const FacultyPanel = ({ apiUrl, role, currentUser }) => {
  const [projects, setProjects] = useState([]);
  const [feedbackMap, setFeedbackMap] = useState({});


  const fetchProjects = async () => {
    try {
      // Fetch projects where the currentLevel matches this user's role
      const projectsRes = await fetch(`${apiUrl}/projects?currentLevel=${role}`);
      const projectsData = await projectsRes.json();

      // Fetch users to get student emails
      const usersRes = await fetch(`${apiUrl}/users`);
      const usersData = await usersRes.json();

      // Map projects with student email
      const projectsWithEmail = projectsData.map(p => {
        const user = usersData.find(u => u.id === p.studentId);
        return { ...p, email: user ? (user.email || user.StudentEmail) : 'Unknown' };
      });

      setProjects(projectsWithEmail);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [role, apiUrl]);

  const handleDecision = async (projId, decision) => {
    const currentFeedback = feedbackMap[projId] || "";
    if (decision === 'Reject' && !currentFeedback.trim()) {
      alert("Please provide feedback/reason for rejection so the HOD can review it.");
      return;
    }

    const workflow = {
      "Internal Guide": "Project In-charge",
      "Project In-charge": "HOD",
      "HOD": "Approved" 
    };

    // Determine next state
    const isApproved = decision === 'Approve';
    const nextLevel = isApproved ? workflow[role] : role; // If rejected, stays at current level for HOD review
    const finalStatus = isApproved ? (nextLevel === "Approved" ? "Completed" : "Pending") : "Rejected";

    const updateData = {
      currentLevel: nextLevel,
      status: finalStatus,
      // Metadata sent to HOD Panel
      inchargeName: currentUser?.name || role,
      inchargeEmail: currentUser?.email || "No Email", 
      inchargeDecision: decision,
      rejectionReason: !isApproved ? currentFeedback : "", 
      lastFeedback: currentFeedback,
      updatedAt: new Date().toISOString()
    };

    try {
      const res = await fetch(`${apiUrl}/projects/${projId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      });

      if (res.ok) {
        // Remove from local view since it's now moved to the next level
        setProjects(projects.filter(p => p.id !== projId));
        setFeedbackMap(""); 
        alert(`Project ${decision}ed and sent to the next level!`);
      }
    } catch (err) {
      alert("Error updating project status.");
      console.error(err);
    }
  }

  const handleFeedbackChange = (projId, value) => {
    setFeedbackMap(prev => ({ ...prev, [projId]: value }));
  };

  return (
    <div className="panel faculty-panel bg-blue-300 min-h-screen rounded shadow-md w-full p-6">
      <h2 className="text-2xl font-bold mb-4">{role} Dashboard</h2>
      <div className="flex flex-wrap gap-4 justify-center">
        {projects.length === 0 ? (
          <p className="bg-white p-4 rounded shadow">No projects pending for your review.</p>
        ) : (
          projects.map(p => (
            <div key={p.id} className="card bg-white p-5 rounded shadow-lg w-80 text-left">
              <h4 className="font-bold text-lg border-b pb-2 mb-2">{p.title}</h4>
              <p className="text-sm text-gray-600 mb-2">Student: {p.email}</p>
              <p className="text-gray-700 mb-4 h-20 overflow-y-auto italic text-sm">"{p.abstract}"</p>
              
              <textarea 
                className="w-full border p-2 text-sm rounded mb-3"
                placeholder="Add rejection reason or approval comments..." 
                value={feedbackMap[p.id] || ""}
                onChange={e => handleFeedbackChange(p.id, e.target.value)}
              />
              
              <div className="flex justify-between gap-2">
                <button 
                  onClick={() => handleDecision(p.id, 'Approve')}
                  className="facultyButton1 bg-green-600 text-white px-3 py-2 rounded text-sm font-bold flex-1 hover:bg-green-700"
                >
                  Approve
                </button>
                <button 
                  onClick={() => handleDecision(p.id, 'Reject')} 
                  className=" facultyButton2 bg-red-600 text-white px-3 py-2 rounded text-sm font-bold flex-1 hover:bg-red-700"
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FacultyPanel;