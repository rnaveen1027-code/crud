import { API_URL } from "../API/Api";
import { 
    fetchParticeError, 
    fetchParticeLoading, 
    fetchParticeSuccess 
} from "../Slice/ParticeSlice";

// 🔹 GET (Read)
export const getData = async (dispatch: any) => {
    dispatch(fetchParticeLoading());
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        dispatch(fetchParticeSuccess(data));
    } catch (error: any) {
        dispatch(fetchParticeError(error.message));
    }
};

// 🔹 POST (Create)
export const addData = async (dispatch: any, newItem: any) => {
    dispatch(fetchParticeLoading());
    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newItem),
        });
        const data = await res.json();
        dispatch(fetchParticeSuccess(data));
    } catch (error: any) {
        dispatch(fetchParticeError(error.message));
    }
};

// 🔹 PUT/PATCH (Update)
export const updateData = async (dispatch: any, id: string, updatedItem: any) => {
    dispatch(fetchParticeLoading());
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "PUT", // or PATCH
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedItem),
        });
        const data = await res.json();
        dispatch(fetchParticeSuccess(data));
    } catch (error: any) {
        dispatch(fetchParticeError(error.message));
    }
};

// 🔹 DELETE
export const deleteData = async (dispatch: any, id: string) => {
    dispatch(fetchParticeLoading());
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
        });
        // Optionally, fetch updated data after deletion
        const res = await fetch(API_URL);
        const data = await res.json();
        dispatch(fetchParticeSuccess(data));
    } catch (error: any) {
        dispatch(fetchParticeError(error.message));
    }
};