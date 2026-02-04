import { UserModel } from "../../DB/Models/user.model.js";

export const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const checkUser = await UserModel.findOne({ where: { email } });
    if (checkUser) {
      return res.status(400).json({ message: "Email already exists!" });
    }

    const user = await UserModel.build({
      name,
      email,
      password,
      role,
    });

    await user.save();

    return res.status(201).json({ message: "User added successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};

export const createOrUpdateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    await UserModel.upsert(
      {
        id,
        name,
        email,
        password,
        role,
      },
      {
        validate: false,
      },
    );

    return res.status(200).json({
      message: "User created or updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Database error",
      error,
    });
  }
};

export const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await UserModel.findOne({ where: { email } });
    if (!user) {
      return res.status(500).json({ message: "This user doesn't exist!" });
    }
    return res
      .status(200)
      .json({ message: "User retrieved successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Database Error", error });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const user = await UserModel.findByPk(id, {
      attributes: { exclude: "role" },
    });
    if (!user) {
      return res.status(500).json({ message: "This user doesn't exist!" });
    }
    return res
      .status(200)
      .json({ message: "User retrieved successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Database Error", error });
  }
};
