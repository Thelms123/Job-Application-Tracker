import { createSlice } from '@reduxjs/toolkit';

const loadFromLocalStorage = () => {
    try {
        const data = localStorage.getItem('jobApplication');
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.log('Failed to load job application from localStorage');
        return [];
    }
};

const saveToLocalStorage = (jobs) => {
    try {
        localStorage.setItem('jobApplication', JSON.stringify(jobs));
    } catch (e) {
        console.log('Failed to save job application to localStorage');
    }
};

const initialState = loadFromLocalStorage();

const jobApplicationSlice = createSlice({
    name: 'jobApplication',
    initialState,
    reducers: {
        addJob: (state, action) => {
            const newJob = {
                id: Date.now().toString(),
                ...action.payload,
            };
            state.unshift(newJob);
            saveToLocalStorage(state);
        },

        updateJob: (state, action) => {
            const index = state.findIndex(
                (job) => job.id === action.payload.id
            );
            if (index !== -1) {
                state[index] = action.payload;
                saveToLocalStorage(state);
            }
        },

        deleteJob: (state, action) => {
            const filtered = state.filter(
                (job) => job.id !== action.payload
            );
            saveToLocalStorage(filtered);
            return filtered;
        },
    },
});

export const { addJob, updateJob, deleteJob } =
    jobApplicationSlice.actions;

export default jobApplicationSlice.reducer;
