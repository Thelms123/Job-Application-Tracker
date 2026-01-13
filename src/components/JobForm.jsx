import React, {useState, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {addJob, updateJob} from '../store/jobApplicationSlice';

const JobForm = ({editingJob = null, onUpdateComplete}) => {
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        title: '',
        company: '',
        status: 'Applied',
        date: new Date().toISOString().split('T')[0],
        }
    );

    useEffect(() => {
        if (editingJob) {
            setFormData(editingJob);
        } else {
            setFormData({
                title: '',
                company: '',
                status: 'Applied',
                date: new Date().toISOString().split('T')[0],
            });
        }
    }, [editingJob]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({...formData, [name] : value});
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingJob) {
            dispatch(updateJob(formData));
            onUpdateComplete();
        } else {
            dispatch(addJob(formData));
            setFormData({
                title: '',
                company: '',
                status: 'Applied',
                date: new Date().toISOString().split('T')[0],
            });
        };

    };

    return(
        <form onSubmit={handleSubmit} className = "bg-white p-6 rounded-lg shadow mb-6">
            <h2 className = "text-xl font-semibold mb-4 text-gray-700">
                {editingJob ? 'Edit Application' : 'Add New Job Application'}
            </h2>
            <div className = "grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                    type = "text"
                    name = "title"
                    placeholder = "Job Title"
                    value = {formData.title}
                    onChange = {handleChange}
                    className = "border border-gray-300 p-2 rounded"
                    required
                />
                <input
                    type = "text"
                    name = "company"
                    placeholder = "Company Name"
                    value = {formData.company}
                    onChange = {handleChange}
                    className = "border border-gray-300 p-2 rounded"
                    required
                />
                <select
                    name = "status"
                    value = {formData.status}
                    onChange = {handleChange}
                    className = "border border-gray-300 p-2 rounded"
                >
                    <option value = "Applied">Applied</option>
                    <option value = "Interviewing">Interviewing</option>
                    <option value = "Offer Received">Offer Received</option>
                    <option value = "Rejected">Rejected</option>
                    <option value = "Ghosted">Ghosted</option>
                </select>
                <input
                    type = "date"
                    name = "date"
                    value = {formData.date}
                    onChange = {handleChange}
                    className = "border border-gray-300 p-2 rounded"
                    required
                />
            </div>


                <button
                type = "submit"
                className = "mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    {editingJob ? "Update" : "Add Job"}
                </button>
        </form>
    );
};

export default JobForm;
