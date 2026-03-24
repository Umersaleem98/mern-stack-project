import User from "../model/userModel.js";
import mongoose from "mongoose";

// CREATE USER
export const create = async (req, res) => {
  try {
    const { email } = req.body;

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User(req.body);
    const saveData = await newUser.save();

    res.status(201).json(saveData);

  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    const userData = await User.find();

    if (!userData || userData.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }

    return res.status(200).json(userData);

  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

// GET USER BY ID
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const userExist = await User.findById(id);

    if (!userExist) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(userExist);

  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};


export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("ID:", id);
    console.log("BODY:", req.body);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);

  } catch (error) {
    console.error("Update Error:", error); // 👈 VERY IMPORTANT
    res.status(500).json({ errorMessage: error.message });
  }
};

// DELETE USER
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "User deleted successfully",
      data: deletedUser
    });

  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};