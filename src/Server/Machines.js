import express from "express"
import cors from "cors"

const app = express();
app.use(cors());
app.use(express.json());

let departments = [
  {
    id: 1,
    name: "Ringframe",
    machines: [
      {
        machineId: "RF-01",
        status: "Running",
        operators: [
          { id: 1, name: "Arun" },
          { id: 2, name: "Kumar" }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Blowroom",
    machines: [
      {
        machineId: "BR-01",
        status: "Running",
        operators: [
          { id: 3, name: "Suresh" }
        ]
      }
    ]
  }
];
  

// Get
app.get("/departments", (req, res) => {
  res.json({
    status: "success",
    data: departments
  });
});


// Create
app.post("/departments", (req, res) => {
  const newDept = {id: Date.now(),
    ...req.body}
  departments.push(newDept);
  res.json({
    status: "created",
    data: newDept
  });
});


// Updated
app.put("/departments/:id", (req, res) => {
  const id = parseInt(req.params.id);
  departments = departments.map((dept) =>
    dept.id === id ? { ...dept, ...req.body } : dept
  );
  res.json({
    status: "updated",
    data: departments
  });
});


// DELETE 
app.delete("/departments/:id", (req, res) => {
  const id = parseInt(req.params.id);
  departments = departments.filter((dept) => dept.id !== id);
  res.json({
    status: "deleted",
    data: departments
  });
});

app.listen(5000, () => {
  console.log("API running on http://localhost:5000");
});