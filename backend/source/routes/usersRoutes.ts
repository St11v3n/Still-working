import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts";
import UsersController from "../controllers/UserController.ts";
import { User } from "../models/User.ts";

const router = express.Router();

router.post("/", checkRequestBody, UsersController.create);
router.get("/", jwtAuth, UsersController.getall);
router.get("/:id", jwtAuth, UsersController.getById);
router.put("/:id", jwtAuth, UsersController.modifyById);
router.delete("/:id", jwtAuth, UsersController.deletedById);

export default router;