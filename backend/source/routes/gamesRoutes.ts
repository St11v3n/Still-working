import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import GamesController from "../controllers/GamesController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import { Game } from "../models/Game.ts";

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, GamesController.create)
//getall
router.get("/", (req, res, next) => {next()}, GamesController.getall)
//getbyid
router.get("/:id", (req, res, next) => {next()}, GamesController.getById)
//modifybyid
router.put("/:id", (req, res, next) => {next()}, jwtAuth, checkRequestBody, GamesController.modifyById)
//deletebyid
router.delete("/:id", (req, res, next) => {next()}, jwtAuth, GamesController.deleteById)
export default router