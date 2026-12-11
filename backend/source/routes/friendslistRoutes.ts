import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import FriendsListController from "../controllers/FriendsListController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, FriendsListController.create)

//getall
router.get("/", (req, res, next) => {next()}, FriendsListController.getall)

export default router