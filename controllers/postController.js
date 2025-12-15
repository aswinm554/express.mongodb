import User from "../models/postModels.js";

export const createUser = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.create({ title, content });
    res.status(201).json(user);

  } catch (error) {
    next(error);
  }
};

// READ ALL
export const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};



// UPDATE
export const updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(user);
};

// DELETE
export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted successfully" });
};