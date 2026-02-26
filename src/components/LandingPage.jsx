import React from 'react';

const LandingPage = () => {
    const navigator = () => { 
        window.location.href = "/login";
    }
  return (
    <div className="landing-container text-center px-4 py-5 bg-blue-100 min-h-80 w-screen">
      <section className="p-6 bg-blue-400  rounded-lg shadow-lg mb-10">
        <h1 className="text-black font-bold ">Academic Project Management System</h1>
        <p className="text-white font-bold mt-7">A secured intranet application to automate project submissions and approvals.</p>
        
        <button onClick={navigator} className="LoginButton bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 mt-5">Student Login</button>
        <button onClick={navigator} className="LoginButton bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 mt-5 ml-5">Faculty Login</button>
        <button onClick={navigator} className="LoginButton bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 mt-5 ml-5">Admin Login</button>
      </section>
{/* work flow section */}
      <div className="workflow-section mb-10">
        <h2 className='text-xl '>How the System Works</h2>
        <div className="workflow-grid flex justify-center gap-10 text-xl mt-6">
          <div className="step-card h-80 w-80 bg-gray-100 p-4 rounded-lg shadow-md text-left">
            <div className="step-num text-center h-10 w-10 p-2 ml-25 bg-blue-500 rounded-full ">1</div>
            <h3 className='text-black font-bold text-center text-2xl m-5'>Student Upload</h3>
            <p>Students upload digital copies of abstracts, synopsis, and source code directly to the server.</p>
          </div>
          <div className="step-card h-80 w-80 bg-gray-100 p-4 rounded-lg shadow-md text-left">
            <div className="step-num text-center h-10 w-10 p-2 ml-25 bg-blue-500 rounded-full">2</div>
            <h3 className='text-black font-bold text-center text-2xl m-5'>Faculty Review</h3>
            <p>Internal Guides and In-charges review submissions online and provide instant feedback.</p>
          </div>
          <div className="step-card h-80 w-80 bg-gray-100 p-4 rounded-lg shadow-md text-left">
            <div className="step-num text-center h-10 w-10 p-2 ml-25 bg-blue-500 rounded-full">3</div>
            <h3 className='text-black font-bold text-center text-2xl m-5'>HOD Approval</h3>
            <p>Final approval is granted by the HOD, and students receive immediate notifications.</p>
          </div>
        </div>
      </div>

      <div className="role-preview p-5 bg-blue-100 ml-35 rounded-lg shadow-md w-300 ">
        <h3 className='text-xl font-bold  '>System Roles</h3>
        <ul className='flex  gap-11 justify-center items-start mt-4 space-y-2 text-lg'>
          <li><strong>Admin:</strong> Manages users and permissions.</li>
          <li><strong>Faculty:</strong> Reviews and tracks project quality.</li>
          <li className=''><strong>Student:</strong> Submits work and tracks approval stages.</li>
        </ul>
      </div>
    </div>
  );
};

export default LandingPage;