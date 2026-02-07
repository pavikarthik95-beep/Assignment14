import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function AddCustomer() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/customers", form);
      alert("Customer Added Successfully");
      navigate("/dashboard");
    } catch (err) {
      alert("Failed to add customer");
    }
  };

  return (
  <div className="container">
    <h2>Add Customer</h2>
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="company" placeholder="Company" onChange={handleChange} />
      <button>Add Customer</button>
    </form>
  </div>
);

}

export default AddCustomer;