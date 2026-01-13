import {configureStore} from '@reduxjs/toolkit';
import jobApplicationReducer from './jobApplicationSlice';


export const store = configureStore({
    reducer: {
        jobApplication : jobApplicationReducer,
    },
});