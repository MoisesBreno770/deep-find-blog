import { Router } from "express";
import postsController from "../controllers/postsController";
import authenticateJwt from "../middlewares/verify-jwt";
import uploadMedia from "../middlewares/uploadMedia";
import commentsRoutes from "./commentsRoutes";
import verifyOwnerPostShip from "../middlewares/verify-owner-post-ship";

const postsRoutes = Router();

postsRoutes.get('/search', postsController.searchPosts);

postsRoutes.route('/')
    .post(authenticateJwt, uploadMedia, postsController.createPost)
    .get(postsController.getPosts);

postsRoutes.route('/:postId')
    .get(postsController.getPostById)
    .put(authenticateJwt, verifyOwnerPostShip(), uploadMedia, postsController.updatePost)
    .delete(authenticateJwt, verifyOwnerPostShip(), postsController.deletePost);

postsRoutes.use('/:postId/comments', commentsRoutes);

export default postsRoutes;