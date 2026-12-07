import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import GamesController from "../controllers/GamesController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, GamesController.create)
//getall
//getbyid
//modifybyid
//deletebyid

export default router