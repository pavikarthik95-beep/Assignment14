import { useEffect, useState } from "react";
import API from "../api/api";
import { Link } from "react-router-dom";

function Dashboard() {
  const [customers, setCustomers] = useState([]);

  const fetchCustomers = () => {
    API.get("/customers").then(res => setCustomers(res.data));
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const deleteCustomer = async (id) => {
    await API.delete(`/customers/${id}`);
    fetchCustomers();
  };

  return (
  <div className="dashboard">
    <h2>Customer Dashboard</h2>

    <a href="/add">
      <button className="add-btn">+ Add Customer</button>
    </a>

    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Company</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {customers.map(c => (
          <tr key={c._id}>
            <td>{c.name}</td>
            <td>{c.email}</td>
            <td>{c.phone}</td>
            <td>{c.company}</td>
            <td>
              <button className="delete-btn" onClick={() => deleteCustomer(c._id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

}

export default Dashboard;