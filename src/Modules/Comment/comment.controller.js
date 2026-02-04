import { Router } from "express";
import * as commentService from "./comment.service.js";
const router = Router();

router.post("/", commentService.createCommentBulk);
router.patch("/:commentId", commentService.updateCommentById);
router.post("/find-or-create", commentService.findOrCreateComment);
router.get("/search", commentService.findCommentByWord);
router.get("/newest/:postId", commentService.findRecentComments);
router.get("/details/:id", commentService.getCommentDetails);


export default router;
