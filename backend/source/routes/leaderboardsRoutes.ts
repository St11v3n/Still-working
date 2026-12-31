import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import LeaderboardsController from "../controllers/LeaderboardsController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import { Leaderboard } from "../models/Leaderboard.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, LeaderboardsController.create)

export default router