import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { setHeaders, url } from './api'
import { toast } from 'react-toastify'
import axios from 'axios'

const initialState = {
    list: [],
    status: null,
    deleteStatus: null,
};
 
export const usersFetch = createAsyncThunk(
    "users/usersFetch",
    async () => {
        try {
            const response = await fetch(`${url}/users`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    ...setHeaders()?.headers,   // attach token here
                },
            });
            const data = await response.json();
            console.log("Fetching users, response:", data);
            return await data;

        } catch (error) {
            console.error("Error fetching users:", error);
        }
    }
);

//USER DELETE

export const userDelete = createAsyncThunk(
    "users/userDelete",
    async (id) => {
        try {
            const response = await axios.delete(`${url}/users/${id}`, setHeaders());
            // toast.error("User Deleted");
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(
                error.response?.data,
                {
                    position: "bottom-left"
                }
            );
        }
    }
)
const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(usersFetch.pending, (state) => {
                state.status = "pending"
            })
            .addCase(usersFetch.fulfilled, (state, action) => {
                state.status = "success"
                state.list = action.payload
            })
            .addCase(usersFetch.rejected, (state) => {
                state.status = "rejected"
            })
        builder
            .addCase(userDelete.pending, (state) => {
                state.deleteStatus = "pending"
            })
            .addCase(userDelete.fulfilled, (state, action) => {
                const newList = state.list.filter(
                    (user) => user._id !== action.payload._id
                );
                state.list = newList;
                state.deleteStatus = "success";
                toast.error("User Deleted", { position: "bottom-left" });
            })
            .addCase(userDelete.rejected, (state) => {
                state.deleteStatus = "rejected"
            })
    },
})

export default usersSlice.reducer;
