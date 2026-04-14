const BASE_URL = "http://localhost:5000/departments";

export const getDepartmentsAPI = async () => {
  const res = await fetch(BASE_URL)
  return res.json()
}

export const addDepartmentAPI = async (data: any) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateDepartmentAPI = async (id: number, data: any) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  /* if (!res.ok) {
    throw new Error("update failded")
  } */
  return res.json();
};

export const deleteDepartmentAPI = async (id: number) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });
};