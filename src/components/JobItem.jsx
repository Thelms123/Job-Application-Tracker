import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteJob } from '../store/jobApplicationSlice';
import JobForm from './JobForm';

const JobItem = ({ job, editingJob, setEditingJob }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm('Delete this application?')) {
      dispatch(deleteJob(job.id));
    }
  };

  const statusColours = {
    Applied: 'bg-yellow-100 text-yellow-800',
    Interviewing: 'bg-blue-100 text-blue-800',
    'Offer Received': 'bg-green-100 text-green-800',
    Rejected: 'bg-red-100 text-red-800',
    Ghosted: 'bg-gray-100 text-gray-800',
  };

  // Are we editing THIS job?
  const isEditing = editingJob?.id === job.id;

  return (
    <div className="bg-white p-4 rounded shadow mb-3">
      {isEditing ? (
        <JobForm
          editingJob={job}
          onUpdateComplete={() => setEditingJob(null)}
        />
      ) : (
        <>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg">{job.title}</h3>
              <p className="text-gray-600">{job.company}</p>
              <p className="text-sm text-gray-500">{job.date}</p>
            </div>

            <span
              className={`px-2 py-1 rounded text-xs font-semibold ${
                statusColours[job.status] || 'bg-gray-100 text-gray-800'
              }`}
            >
              {job.status}
            </span>
          </div>

          {/* Action buttons */}
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => setEditingJob(job)}
              className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Edit
            </button>

            <button
              onClick={handleDelete}
              className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default JobItem;
