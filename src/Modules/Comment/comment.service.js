import { Op } from "sequelize";
import { UserModel } from "../../DB/Models/user.model.js";
import { CommentModel } from "./../../DB/Models/comment.model.js";
import { PostModel } from "./../../DB/Models/post.model.js";

export const createCommentBulk = async (req, res) => {
  try {
    const commentArray = req.body;

    const comments = await CommentModel.bulkCreate(commentArray);
    if (!comments) {
      return res.status(500).json({ message: "Failed to add comments!" });
    }

    return res
      .status(201)
      .json({ message: "Comments added successfully", comments });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};

export const updateCommentById = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    const checkUser = await UserModel.findByPk(userId);
    if (checkUser === null) {
      return res.status(500).json({ message: "This user doesn't exist!" });
    }

    const checkCommentOwner = await CommentModel.findByPk(commentId);

    if (checkCommentOwner === null) {
      return res.status(500).json({ message: "This comment doesn't exist!" });
    }
    if (checkCommentOwner.dataValues.userId !== userId) {
      return res
        .status(400)
        .json({ message: "You are not authorized to perform this action!" });
    }

    const updatedComment = await CommentModel.update(
      { content },
      { where: { id: commentId } },
    );

    if (!updatedComment) {
      return res.status(500).json({ message: "Failed to update comment!" });
    }

    return res
      .status(200)
      .json({ message: "Comment updated successfully", content });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};

export const findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const checkUser = await UserModel.findByPk(userId);
    if (checkUser === null) {
      return res.status(500).json({ message: "This user doesn't exist!" });
    }

    const checkPost = await PostModel.findByPk(postId);
    if (checkPost === null) {
      return res.status(500).json({ message: "This post doesn't exist!" });
    }

    const [comment, created] = await CommentModel.findOrCreate({
      where: { postId, userId, content },
    });

    if (created) {
      return res.status(201).json({
        message: "A new comment has been added successfully!",
        comment,
      });
    }

    return res
      .status(200)
      .json({ message: "Comment updated successfully", comment });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};

export const findCommentByWord = async (req, res) => {
  try {
    const { word } = req.query;

    const { count, rows } = await CommentModel.findAndCountAll({
      where: {
        content: {
          [Op.substring]: word,
        },
      },
    });

    const comments = rows;

    if (count === 0) {
      return res
        .status(400)
        .json({ message: "This are no comments that contain this word!" });
    }

    return res
      .status(200)
      .json({ message: "Retrieved comments successfully!", count, comments });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};

export const findRecentComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await PostModel.findByPk(postId, {
      include: [
        {
          model: CommentModel,
          separate: true,
          limit: 3,
          order: [["createdAt", "DESC"]],
          attributes: ["id", "content", "createdAt"],
        },
      ],
    });
    if (!post) {
      return res.status(500).json({ message: "This post doesn't exist!" });
    }

    if (post.Comments.length === 0) {
      return res
        .status(404)
        .json({ message: "This post doesn't have any comments!" });
    }
    const comments = post.Comments;

    return res
      .status(200)
      .json({ message: "Retrieved comments successfully!", comments });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};

export const getCommentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await CommentModel.findByPk(id, {
      include: [
        {
          model: UserModel,
          attributes: ["id", "name", "email"],
        },
        { model: PostModel, attributes: ["id", "title", "content"] },
      ],
      attributes: ["id", "content"],
    });
    if (!comment) {
      return res.status(404).json({ message: "This comment doesn't exist!" });
    }
    return res
      .status(200)
      .json({ message: "Retrieved comment details successfully!", comment });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};
