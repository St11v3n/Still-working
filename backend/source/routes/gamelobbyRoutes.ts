import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import { GameLobby } from "../models/GameLobby.ts";
import GameLobbyController from "../controllers/GameLobbyController.ts";

const router = express.Router();
//Create
router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, GameLobbyController.create)
//Get all
router.get("/", (req, res, next) => {next()}, GameLobbyController.getall)
//Get by ID
router.get("/:id", (req, res, next) => {next()}, GameLobbyController.getById)
//Modify by ID
router.put("/:id", (req, res, next) => {next()}, jwtAuth, checkRequestBody, GameLobbyController.modifyById)
//Delete by ID
router.delete("/:id", (req, res, next) => {next()}, jwtAuth, GameLobbyController.deleteById)

export default router