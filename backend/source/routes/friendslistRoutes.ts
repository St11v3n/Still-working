import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import FriendsListController from "../controllers/FriendsListController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, FriendsListController.create)

//getall
router.get("/", (req, res, next) => {next()}, FriendsListController.getall)

//getbyid
router.get("/:FriendsListID", (req, res, next) => {next()}, FriendsListController.getById)

//modifybyid
router.put("/:FriendsListID", (req, res, next) => {next()}, jwtAuth, checkRequestBody, FriendsListController.modifyById)

//deletebyid
router.delete("/:FriendsListID", (req, res, next) => {next()}, jwtAuth, FriendsListController.deleteById)

export default router