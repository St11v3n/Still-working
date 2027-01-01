import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import { GameLobby } from "../models/GameLobby.ts";
import GameLobbyController from "../controllers/GameLobbyController.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, GameLobbyController.create)

export default router