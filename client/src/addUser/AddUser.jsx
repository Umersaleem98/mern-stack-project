import React, { useState } from "react";
import axios from "axios";
import "./users.css";
import { useNavigate } from "react-router-dom";

const AddUser = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "", address: "" });

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/user", user);
      navigate("/");
    } catch (error) {
      console.log("Error adding user", error);
    }
  };

  return (
    <div className="userTable">
      <h2 className="title">Add New User</h2>
      <form onSubmit={handleSubmit} className="addUserForm">
        <input type="text" name="name" placeholder="Name" value={user.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={user.email} onChange={handleChange} required />
        <input type="text" name="address" placeholder="Address" value={user.address} onChange={handleChange} required />
        <button type="submit" className="btn add">Add User</button>
      </form>
    </div>
  );
};

export default AddUser;