import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts";
import { Vote } from "../models/Vote.ts";
import VotesController from "../controllers/VotesController.ts";

const router = express.Router();

router.post("/", checkRequestBody, VotesController.create);
router.get("/", checkRequestBody, VotesController.getall);

export default router;