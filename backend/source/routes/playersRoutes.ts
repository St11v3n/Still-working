import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import PlayersController from "../controllers/PlayersController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import { Player } from "../models/Player.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, PlayersController.create)

export default router;