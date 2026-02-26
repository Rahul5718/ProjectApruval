import { useEffect, useState } from "react";

const StudentPanel = ({ apiUrl, studentId }) => {
  const [project, setProject] = useState({ title: '', abstract: '', code: '', report: '' });
  const [status, setStatus] = useState(null);

  // Check progress
  const fetchStatus = () => {
  fetch(`${apiUrl}/projects?studentId=${studentId}`)
    .then(res => res.json())
    .then(data => {
      if (data && data.length > 0) {
        // Get the latest project submission
        setStatus(data[data.length - 1]); 
      } else {
        // Explicitly set to null if no projects are found in DB
        setStatus(null); 
      }
    })
    .catch(err => {
      console.error("Error fetching status:", err);
      setStatus(null);
    });
};

  useEffect(() => {
    fetchStatus();
  }, [studentId]);

  const getDisplayStatus = () => {
  if (!status) return "No Submission";

  // If HOD has approved, it's fully Approved
  if (status.status === 'Approved' && status.currentLevel === 'Completed') {
    return "Approved";
  }

  // If In-charge approved but it's now with the HOD
  if (status.status === 'Approved' && status.currentLevel === 'HOD') {
    return "Pending at HOD";
  }

  // If it's still with the In-charge
  if (status.status === 'on Review' || status.status === 'Pending') {
    return "Pending at In-charge";
  }

  // Otherwise return the raw status (like Rejected)
  return status.status;
};

 const getStatusColor = (displayStatus) => {
  switch (displayStatus) {
    case 'Approved': 
      return 'text-green-500';
    case 'Rejected': 
      return 'text-red-500';
    case 'Pending at HOD':
    case 'Pending at In-charge':
    case 'on Review':
      return 'text-blue-500';
    default: 
      return 'text-gray-500';
  }
};

  const handleUpload = async (e) => {
    e.preventDefault();
    const newSubmission = { 
      ...project, 
      studentId, 
      currentLevel: 'Project In-charge', // Starts here
      status: 'on Review' // Initial status
    };
    const response = await fetch(`${apiUrl}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSubmission)
    });

    if (response.ok) {
      alert("Project submitted for review!");
      fetchStatus(); // <--- REFRESH AUTOMATICALLY AFTER UPLOAD
    }
  };

  return (
    <div className="panel student-panel  text-center p-5 flex flex-col items-center gap-5 min-h-screen rounded shadow-md w-full">
      <h2 className="text-3xl font-bold shadow-2xl shadow-blue-500 p-5">Submit Project Materials</h2>
      <form onSubmit={handleUpload} className="p-4  space-x-1 rounded flex flex-col gap-4 w-full max-w-md mt-8 space-y-5">
        <input placeholder="Title" onChange={e => setProject({...project, title: e.target.value})} className="border-2 text-lg"/>
        <textarea placeholder="Abstract" onChange={e => setProject({...project, abstract: e.target.value})} className="border-2"/>
        <input placeholder="Code Repository Link" onChange={e => setProject({...project, code: e.target.value})} className="border-2 text-lg" />
        <button type="submit">Submit All</button>
      </form>
      
      {status ? (
        <div className="tracker p-4 rounded mt-5 border-2 w-full max-w-md flex flex-col items-center gap-5 bg-white">
          <h3 className="text-2xl">
            Current Stage: <span className="text-blue-600 font-bold">{status.currentLevel}</span>
          </h3>
          <p className={`text-2xl font-bold ${getStatusColor(getDisplayStatus())}`}>
            Status: {getDisplayStatus()}
          </p>
          <button 
            onClick={fetchStatus} 
            className="Approved bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Refresh Status
          </button>
        </div>
      ) : (
        <p className="mt-5 text-gray-500 italic">No projects submitted yet.</p>
      )}
    </div>
  );
};export default StudentPanel;