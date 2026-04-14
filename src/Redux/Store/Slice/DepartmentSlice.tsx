import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    departmentsData : {
    data: null,
    loading: false,
    error: null,
    }
}
const departmentSlice = createSlice({
    name: "department",
    initialState,
    reducers: {
        fetchDepartmentsLoading(state) {
            state.departmentsData.loading = true,
            state.departmentsData.error = null
        },
        fetchDepartmentsSuccess(state, action) {
            state.departmentsData.loading = false,
            state.departmentsData.data = action.payload
        },
        fetchDepartmentsError (state, action) {
            state.departmentsData.loading = false,
            state.departmentsData.error = action.payload
        },
        fetchDepartmentsLogout(state) {
          state.departmentsData.data = null,
           state.departmentsData.loading = false,
            state.departmentsData.error = null
        }    
     }
        
})

export const 
{fetchDepartmentsLoading, fetchDepartmentsSuccess, 
fetchDepartmentsError, fetchDepartmentsLogout } = departmentSlice.actions

export default departmentSlice.reducer;