import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts";
import { Vote } from "../models/Vote.ts";
import VotesController from "../controllers/VotesController.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, checkRequestBody, VotesController.create);
router.get("/", (req, res, next) => {next()}, VotesController.getall);
router.get("/:id", (req, res, next) => {next()}, VotesController.getById);
router.put("/:id", (req, res, next) => {next()}, jwtAuth, checkRequestBody, VotesController.modifyById);

export default router;