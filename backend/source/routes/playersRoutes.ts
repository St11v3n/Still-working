import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import PlayersController from "../controllers/PlayersController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import { Player } from "../models/Player.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, PlayersController.create)

//getall
router.get("/", (req, res, next) => {next()}, PlayersController.getall)

//getbyid
router.get("/:PlayerID", (req, res, next) => {next()}, PlayersController.getById)

//modifybyid
router.put("/:PlayerID", (req, res, next) => {next()}, jwtAuth, checkRequestBody, PlayersController.modifyById)

//deletebyid
router.delete("/:PlayerID", (req, res, next) => {next()}, jwtAuth, PlayersController.deleteById)

//delete_when_no_hearts_left
router.delete("/no-hearts/:PlayerID", (req, res, next) => {next()}, jwtAuth, PlayersController.delete_Player_With_Zero_Hearts)

export default router;