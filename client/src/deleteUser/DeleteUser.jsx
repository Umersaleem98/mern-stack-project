import React, { useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const DeleteUser = () => {
  const { id } = useParams(); // get user id from URL
  const navigate = useNavigate();

  useEffect(() => {
    const deleteUser = async () => {
      if (window.confirm("Are you sure you want to delete this user?")) {
        try {
          await axios.delete(`http://localhost:8000/api/user/${id}`);
          navigate("/"); // go back to Users list
        } catch (err) {
          console.log("Error deleting user:", err);
        }
      } else {
        navigate("/"); // if cancelled, just go back
      }
    };

    deleteUser();
  }, [id, navigate]);

  return null; // component renders nothing
};

export default DeleteUser;