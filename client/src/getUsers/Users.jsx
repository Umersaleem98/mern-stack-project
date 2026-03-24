import React, { useEffect, useState } from "react";
import "./users.css";
import axios from "axios";
import { Link } from "react-router-dom";

// Font Awesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash, faUserPlus } from "@fortawesome/free-solid-svg-icons";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/users");
        setUsers(response.data);
      } catch (error) {
        console.log("Error while fetching data", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="userTable">
      <div className="header">
        <h2 className="title">User List</h2>
        <Link to="/add" className="btn add">
          <FontAwesomeIcon icon={faUserPlus} /> Add User
        </Link>
      </div>

      <table className="table table-bordered custom-table">
        <thead>
          <tr>
            <th>Sr#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user._id || index}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
                <td>
                  <Link className="btn edit" to={`/update/${user._id}`}>
                    <FontAwesomeIcon icon={faEdit} /> Edit
                  </Link>
                  <Link className="btn delete" to={`/delete/${user._id}`}>
                    <FontAwesomeIcon icon={faTrash} /> Delete
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No Users Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
