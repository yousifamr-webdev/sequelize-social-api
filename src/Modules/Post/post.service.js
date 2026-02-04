import { PostModel } from "../../DB/Models/post.model.js";
import { UserModel } from "./../../DB/Models/user.model.js";
import { CommentModel } from "./../../DB/Models/comment.model.js";

export const createPost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    const post = await PostModel.build({
      title,
      content,
      userId,
    });

    await post.save();

    return res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId } = req.body;

    const post = await PostModel.findByPk(postId);
    if (!post) {
      return res.status(404).json({ message: "This post doesn't exist!" });
    }
    if (post.userId !== userId) {
      return res
        .status(400)
        .json({ message: "You are not authorized to perform this action!" });
    }

    const isDestroyed = await PostModel.destroy({
      where: { id: postId },
      force: true,
    });
    if (!isDestroyed) {
      return res.status(500).json({ message: "Failed to delete this post!" });
    }

    return res.status(201).json({ message: "Post deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};

export const getPostDetails = async (req, res) => {
  try {
    const posts = await PostModel.findAll({
      include: [
        {
          model: UserModel,
          attributes: ["id", "name"],
        },
        { model: CommentModel, attributes: ["id", "content"] },
      ],
      attributes: ["id", "title"],
    });
    if (!posts) {
      return res.status(500).json({ message: "Failed to fetch posts!" });
    }
    return res
      .status(200)
      .json({ message: "Posts retrieved successfully!", posts });
  } catch (error) {
    return res.status(500).json({ message: "Database error", error });
  }
};

export const getPostCommentCount = async (req, res) => {
  try {
    const posts = await PostModel.findAll({
      attributes: ["id", "title"],

      include: [
        {
          model: CommentModel,
          attributes: ["id", "content"],
        },
      ],
    });

    if (!posts) {
      return res.status(500).json({ message: "Failed to fetch posts!" });
    }

    const result = posts.map((post) => ({
      id: post.id,
      title: post.title,
      commentCount: post.Comments.length,
    }));

    return res
      .status(200)
      .json({ message: "Posts retrieved successfully!", result });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Database error", error });
  }
};
