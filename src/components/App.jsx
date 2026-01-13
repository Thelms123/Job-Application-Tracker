import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import JobForm from './JobForm';
import JobList from './JobList';

const App = () => {
  // Get jobs from Redux store
  const jobs = useSelector(state => state.jobApplication);

  // Global editing state
  const [editingJob, setEditingJob] = useState(null);

  // Called when JobForm update is complete
  const handleUpdateComplete = () => {
    setEditingJob(null); // Exit edit mode
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Job Application Tracker
        </h1>

        {/* Job form */}
        <JobForm
          editingJob={editingJob}
          onUpdateComplete={handleUpdateComplete}
        />

        {/* Job list */}
        <JobList
          jobs={jobs}
          editingJob={editingJob}
          setEditingJob={setEditingJob} // allows editing a job
        />
      </div>
    </div>
  );
};

export default App;
