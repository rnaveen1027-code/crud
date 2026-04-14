import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDepartments,updateDepartment,deleteDepartment,addDepartment } from "../Action/DepartmentAction";
import { useNavigate } from "react-router-dom";
import { fetchDepartmentsLogout } from "../Slice/DepartmentSlice";

const Dashboard = () => {
  const dispatch = useDispatch<any>();
  const navigate = useNavigate()
 // const [ showSpinner, setShowSpinner ] = useState(false)

  const { data, loading, error } = useSelector(
    (state: any) => state.departments.departmentsData
  );
  

  // ADD
  const handleAdd = () => {
  const name = prompt("Department Name");
  if (!name) return;
  const machineId = prompt("Machine ID");
  const status = prompt("Status (Running/Stopped)");
  const operatorsInput = prompt("Operators (comma separated)");
  const newData = {
    name,
    machines: [
      {
        machineId,
        status,
        operators: operatorsInput
          ?.split(",")
          .map((op: string, i: number) => ({
            id: + i,
            name: op.trim()
          }))
      }
    ]
  };

  dispatch(addDepartment(newData));
};

 //Delete
  const handleDelete = (id: number) => {
    dispatch(deleteDepartment(id))
  }

  //Edit
  const handleEdit = (dept: any) => {
  const machine = dept.machines?.[0]; 

  const newName = prompt("Enter new Department Name", dept.name);
  if (!newName) return;

  const newMachineId = prompt("Enter new Machine ID", machine?.machineId);
  if (!newMachineId) return;

  const newStatus = prompt("Enter new Status (Running / Stopped)", machine?.status);
  if (!newStatus) return;

  const newOperators = prompt(
    "Enter Operators (comma separated)",
    machine?.operators?.map((op: any) => op.name).join(",")
  );
  if (!newOperators) return;
  const updatedDept = {
    ...dept,
    name: newName.trim(),
    machines: [
      {
        ...machine,
        machineId: newMachineId.trim(),
        status: newStatus.trim(),
        operators: newOperators.split(",").map((op: string) => ({ name: op.trim() })),
      },
    ],
  };
  dispatch(updateDepartment(dept.id, updatedDept));
};

  const handleLogout = () => {
    dispatch(fetchDepartmentsLogout())
    navigate("/")
  }
  

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

  /* useEffect(() => {
  if (!loading) {
    const timer = setTimeout(() => setShowSpinner(false), 1500)
    return () => clearTimeout(timer)
  }
  }, [loading])
   if (showSpinner) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  } */

  if (loading){
     return <h2>Loading.....</h2>
  }
    
  if (error) return <h2>error: {error}</h2>
  console.log(loading, "loading");
  

  return (
    <div style={{ padding: "20px" }}>

      <div style={{ padding: "20px" }}>
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm rounded">
       <div className="container-fluid">
      {/* Title */}
      <span className="navbar-brand mb-0 h2">Department Dashboard</span>

      {/* Buttons aligned to right */}
      <div className="d-flex ms-auto gap-2">
        <button
          className="btn btn-outline-success"
          onClick={handleAdd}
        ><i className="fa-solid fa-plus"></i> 
          Add New
        </button>
        <button
          className="btn btn-outline-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
           </div>
          </div>
       </nav>
    </div>

      {error && <h3 style={{ color: "red" }}>{error}</h3>}
    <div className="table-responsive mt-3">
      <table className="table table-bordered table-striped table-hover align-middle text-center">
    
      <thead className="table-dark">
      <tr>
        <th>Department</th>
        <th>Machine ID</th>
        <th>Status</th>
        <th>Operators</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
      {data?.length > 0 ? (
        data.flatMap((dep: any) => 
          dep.machines?.map((machine: any) => (
            <tr key={machine.machineId}>
              <td>{dep.name}</td>
              <td>{machine.machineId}</td>
              <td>
                <span
                  className={`badge ${
                    machine.status === "Running"
                      ? "bg-success"
                      : "bg-danger"
                  }`}
                >
                  {machine.status}
                </span>
              </td>
              <td>
                {machine.operators
                  ?.map((op: any) => op.name)
                  .join(", ")}
              </td>
              <td>
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => handleEdit(dep)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(dep.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )
      ) : (
        <tr>
          <td colSpan={5} className="text-center">
            No Data Found
          </td>
        </tr>
      )}
    </tbody>

  </table>
</div>
    </div>
  );
};

export default Dashboard;