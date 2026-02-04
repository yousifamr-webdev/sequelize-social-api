import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";

export const UserModel = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          if (value.length > 6) {
            throw new Error("Password must not be greater than 6 characters");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM,
      values: ["user", "admin"],
    },
  },
  {
    timestamps: true,
    paranoid: true,
    hooks: {
      beforeCreate(value) {
        if (value.dataValues.name.length < 2) {
          throw new Error("Name cannot be less than 2 characters");
        }
      },
    },
  },
);
