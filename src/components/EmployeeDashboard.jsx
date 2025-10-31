import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const [employees, setEmployees] = useState([]);

  const navigate=useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8000/getAll")
      .then((response) => {
        console.log(response.data);
        setEmployees(response.data);
      })
      .catch((error) => {
        console.log("Something went wrong:", error);
      });
  }, []);

  const deleteEmployee = (id) => {
    axios
      .delete(`http://localhost:8000/delete?id=${id}`)
      .then((response) => {
        if (response.data === true) {
          alert("Employee deleted successfully!");

          const remainingEmp = employees.filter((emp) => emp.id !== id);
          setEmployees(remainingEmp);

        } else {
          alert("Failed to delete employee.");
        }
      })
      .catch((error) => alert(error.message || "Something went wrong"));
  };

  const showEmployee = (id) => {

    navigate(`/employee-profile/${id}`);
  };



  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Employee Dashboard
      </h1>

      <div className="overflow-x-auto w-11/12 md:w-3/4 bg-white shadow-lg rounded-2xl p-6">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="p-3 border-b text-center">#</th>
              <th className="p-3 border-b">ID</th>
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Email</th>
              <th className="p-3 border-b">Password</th>
              <th className="p-3 border-b text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((emp, index) => (
                <tr
                  key={emp.id || index}
                  className="hover:bg-gray-50 transition duration-150"
                >
                  <td className="p-3 border-b text-center">{index + 1}</td>
                  <td className="p-3 border-b">{emp.id}</td>
                  <td className="p-3 border-b">{emp.name}</td>
                  <td className="p-3 border-b">{emp.email}</td>
                  <td className="p-3 border-b">{emp.password}</td>
                  <td className="p-3 border-b text-center">
                    <button
                      onClick={() => deleteEmployee(emp.id)}
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold px-3 py-1 mr-3 rounded-md transition duration-200"
                    >
                      Delete
                    </button>

                    <button
                      onClick={() => showEmployee(emp.id)}
                      className="bg-blue-500 hover:bg-blue-300 text-white font-semibold px-3 py-1 rounded-md transition duration-200"
                    >
                      Show
                    </button>

                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center p-4 text-gray-500 italic"
                >
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeDashboard;

