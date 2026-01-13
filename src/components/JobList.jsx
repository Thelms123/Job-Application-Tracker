import React from 'react';
import {useSelector} from 'react-redux';
import JobItem from './JobItem';

const JobList = ({job, setEditingJob}) => {
    const jobs = useSelector((state) => state.jobApplication);

    if (jobs.length === 0) {
        return(
            <div className = "text-center text-gray-500 py-8">
                No job applications yet. Add your first one!
            </div>
        );
    }

    return(
        <div>
            <h2 className = "text-2xl font-semibold mb-4 text-gray-800">Your applications</h2>
            <div className="space-y-4">
                {jobs.map(job => (
                <JobItem
                    key={job.id}
                    job={job}
                    setEditingJob={setEditingJob}
                />
                ))}
            </div>
        </div>
    )
}
export default JobList;