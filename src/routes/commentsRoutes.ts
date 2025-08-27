import { Router } from "express";
import authenticateJwt from "../middlewares/verify-jwt";
import commentsController from "../controllers/commentsController";
import uploadMedia from "../middlewares/uploadMedia";
import verifyOwnerCommentsShip from "../middlewares/verify-owner-comments-ship";

const commentsRoutes = Router({ mergeParams: true });

commentsRoutes.route('/')
    .post(authenticateJwt, uploadMedia, commentsController.createComment)
    .get(authenticateJwt, commentsController.getCommentsByPostId);

commentsRoutes.route('/:commentId')
    .get(authenticateJwt,commentsController.getCommentById)
    .put(authenticateJwt, verifyOwnerCommentsShip(), uploadMedia, commentsController.updateComment)
    .delete(authenticateJwt, verifyOwnerCommentsShip(), commentsController.deleteComment);

export default commentsRoutes;