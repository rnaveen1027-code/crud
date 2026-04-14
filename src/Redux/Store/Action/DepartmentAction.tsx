import { deleteDepartmentAPI, getDepartmentsAPI, updateDepartmentAPI, addDepartmentAPI } from "../API/DepartmentApi";

import {
  fetchDepartmentsLoading,
  fetchDepartmentsSuccess,
  fetchDepartmentsError
} from "../Slice/DepartmentSlice";

// Get
export const fetchDepartments = () => {
  return async (dispatch: any) => {
    dispatch(fetchDepartmentsLoading());
    try {
      const res = await getDepartmentsAPI();
    dispatch(fetchDepartmentsSuccess(res.data)); 
    } catch (error: any) {
      dispatch(fetchDepartmentsError(error.message));
    }
  };
};

//Add
export const addDepartment = (data: any) => async (dispatch: any) => {
  try{
      await addDepartmentAPI(data);
      dispatch(fetchDepartments())
  }catch (error: any){
    dispatch(fetchDepartmentsError(error.message))
  }
};



//Edit 
export const updateDepartment = (id: number, data: any) => async (dispatch: any) => {
  try {
    await updateDepartmentAPI(id, data);
    dispatch(fetchDepartments());
  } catch (error: any) {
    dispatch(fetchDepartmentsError(error.message));
  }
};

//Delete
export const deleteDepartment = (id:number) => {
    return async(dispatch: any) => {
        dispatch(fetchDepartmentsLoading())
    try{
        await deleteDepartmentAPI(id)
        dispatch(fetchDepartments())
    }catch (error: any) {
        dispatch(fetchDepartmentsError(error.message))
    }
    }
}