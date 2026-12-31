import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import LeaderboardsController from "../controllers/LeaderboardsController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import { Leaderboard } from "../models/Leaderboard.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, LeaderboardsController.create)

//getall
router.get("/", (req, res, next) => {next()}, LeaderboardsController.getall)

//getById
router.get("/:LeaderboardID", (req, res, next) => {next()}, LeaderboardsController.getById)

//modifyById
router.put("/:LeaderboardID", (req, res, next) => {next()}, jwtAuth, checkRequestBody, LeaderboardsController.modifyById)

//deletebyId
router.delete("/:LeaderboardID", (req, res, next) => {next()}, jwtAuth, LeaderboardsController.deleteById)

//tie_ranks_to_highest_score

router.put("/tie-rank-to-score/:GameID", (req, res, next) => {next()}, jwtAuth, LeaderboardsController.tie_ranks_to_highest_scores)

export default router