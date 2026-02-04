import { sequelize } from "../connection.js";
import { DataTypes, Model } from "sequelize";
import { UserModel } from "./user.model.js";
import { PostModel } from "./post.model.js";

export class CommentModel extends Model {}

CommentModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    postId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Comment",
    timestamps: true,
    paranoid: true,
  },
);

UserModel.hasMany(CommentModel, { foreignKey: "userId" });
CommentModel.belongsTo(UserModel, { foreignKey: "userId" });

PostModel.hasMany(CommentModel, { foreignKey: "postId" });
CommentModel.belongsTo(PostModel, { foreignKey: "postId" });
