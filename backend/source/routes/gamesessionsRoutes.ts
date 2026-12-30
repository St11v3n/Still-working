import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import GameSessionsController from "../controllers/GameSessionsController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import { GameSession } from "../models/GameSession.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, GameSessionsController.create)

//getall
router.get("/", (req, res, next) => {next()}, GameSessionsController.getall)

//getall
router.get("/:GameSessionID", (req, res, next) => {next()}, GameSessionsController.getById)

export default router