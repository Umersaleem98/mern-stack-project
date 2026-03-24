import express from "express";
import { create, getAllUsers, getUserById, updateUser, deleteUser } from "../controller/userController.js";

const route = express.Router();

route.post("/user", create);
route.get("/users", getAllUsers);
route.get("/user/:id", getUserById);
route.put("/user/:id", updateUser); // 👈 update route
route.delete("/user/:id", deleteUser); // 👈 delete route
export default route;