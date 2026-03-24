import React, { useEffect, useState } from "react";
import axios from "axios";
import "../getUsers/users.css"; // shared styling
import { useParams, useNavigate } from "react-router-dom";

const UpdateUser = () => {
  const { id } = useParams(); // get user id from URL
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "", address: "" });

  // Fetch single user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/user/${id}`);
        setUser(res.data);
      } catch (err) {
        console.log("Error fetching user:", err);
      }
    };
    fetchUser();
  }, [id]);

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8000/api/user/${id}`, user);
      navigate("/"); // go back to Users list
    } catch (err) {
      console.log("Error updating user:", err);
    }
  };

  return (
    <div className="userTable">
      <h2 className="title">Update User</h2>
      <form onSubmit={handleSubmit} className="addUserForm">
        <input type="text" name="name" value={user.name} onChange={handleChange} required />
        <input type="email" name="email" value={user.email} onChange={handleChange} required />
        <input type="text" name="address" value={user.address} onChange={handleChange} required />
        <button type="submit" className="btn add">Update User</button>
      </form>
    </div>
  );
};

export default UpdateUser;