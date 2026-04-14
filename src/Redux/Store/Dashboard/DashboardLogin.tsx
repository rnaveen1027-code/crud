import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {fetchDepartmentsError, fetchDepartmentsLoading, fetchDepartmentsSuccess} from "../Slice/DepartmentSlice"
import { useNavigate } from 'react-router-dom'

function DashboardLogin() {

    const [ username, setUsername] = useState('')
    const [ password, setPassword ] = useState('')

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { error} = useSelector((state:any) => state.departments.departmentsData);

    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(fetchDepartmentsLoading())

        setTimeout(() => {
            if(username === "Admin" && password === "123") {
                dispatch(fetchDepartmentsSuccess())
                navigate("/dashboard")
            } else {
                dispatch(fetchDepartmentsError("Only Admin can Access"))
            }
        },1000)
    }


  return (
  <div className="container d-flex justify-content-center align-items-center vh-100">
  <div className="card p-4 shadow-sm" style={{ maxWidth: "400px", width: "100%" }}>
    <h2 className="text-center mb-4">Admin Login</h2>
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <input
          type="password"
          className="form-control"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="btn btn-primary w-100">
      Login
        
      </button>
      
      {error && <p className="text-danger mt-2 text-center">{error}</p>}
    </form>
  </div>
</div>
  )
}

export default DashboardLogin