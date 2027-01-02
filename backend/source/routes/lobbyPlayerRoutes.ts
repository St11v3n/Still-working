import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import LobbyPlayerController from "../controllers/LobbyPlayerController.ts";

const router = express.Router();
//create
router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, LobbyPlayerController.create)
//getall
router.get("/", (req, res, next) => {next()}, LobbyPlayerController.getall)
//getbyid
router.get("/:lobbyPlayerId", (req, res, next) => {next()}, LobbyPlayerController.getById)
//modifybyid
router.put("/:lobbyPlayerId", (req, res, next) => {next()}, jwtAuth, checkRequestBody, LobbyPlayerController.modifyById)
//deletebyid
router.delete("/:lobbyPlayerId", (req, res, next) => {next()}, jwtAuth, LobbyPlayerController.deleteById)

export default router;