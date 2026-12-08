import * as express from "express"
import {db} from "../db.ts"
import Utillities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import { Game } from "../models/Game.ts"
import { resolveTlsa } from "node:dns"

const GamesController = {
    async create(req: express.Request, res: express.Response) {
        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error:"Access Denied, missing credentials"})
        }

        //check content
        const requiredFields = ["GameID", "GameType", "PlayerCount", "SessionType", "GameLength", "AdminID"]

        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }
        const newGame = {
            GameID: uuidv7(),
            GameType: req.body.GameType,
            PlayerCount: req.body.PlayerCount,
            SessionType: req.body.SessionType,
            GameLength: req.body.GameLength,
            AdminID: uuidv7()
        }

        const createdGame = await db.games.create(newGame)

        return res
        .location(`${Utillities.getBaseUrl(req)}/games/${createdGame.GameID}`)
        .send({"OK":"OK"})
        .status(201);
    },
    
    async getall(req: express.Request, res: express.Response ) {
        const games = await db.games.findAll();
        return res.status(200).send(
            games.map(
            ({GameID, GameType, PlayerCount, SessionType, GameLength, AdminID }) =>
                {return{GameID, GameType, PlayerCount, SessionType, GameLength, AdminID}}
            ) 
            
        )
    },
    async getById(req: express.Request, res: express.Response){
        const game = await GamesController.getGame(req, res)
        if (!game) {
            return
        }
        return res.status(200).send(game)
    },

    async modifyById(req: express.Request, res:express.Response) {
        //must be admin
        if (!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})
        }

        const requiredFields = ["GameType", "PlayerCount", "SessionType", "GameLength"]
        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400)
            .send({
                error:"Missing parameters, please review data",
                missing: missingFields
            })
        }

        const gameToBeModified = await GamesController.getGame(req, res)
        if (!gameToBeModified) {
            return res.status(404).send({error:`Game with this ID is not found. ${req.params.id}`})
        }

        const modifiedGame = {
            GameType: req.body.GameType || gameToBeModified.GameType,
            PlayerCount: req.body.PlayerCount || gameToBeModified.PlayerCount,
            SessionType: req.body.SessionType || gameToBeModified.SessionType,
            GameLength: req.body.GameLength || gameToBeModified.GameLength
        }

        await db.games.update(modifiedGame,
            {where:
                {GameID:req.params.id}
            }
        )
        return res.location(`${Utillities.getBaseUrl(req)}/games/${gameToBeModified}`)
        .status(201)
        .send(modifiedGame)
    },

    async deleteById(req: express.Request, res: express.Response) {
        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }

        const handler = await db.users.findByPk(res.locals.userId)

        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})
        }

        if (!req.params.id) {
            return res.status(400).send({error: "No id provided."})
        }

        const gameToBeDeleted = await GamesController.getGame(req, res)

        if (!gameToBeDeleted) {
            return;
        }

        await gameToBeDeleted .destroy();
        return res.status(204).send({error: "No content"})
    },

    async getGame(req: express.Request, res: express.Response) {
        let gameId: string = req.params.id as string
        const game = await db.games.findByPk(gameId)
        if (!game) {
            res.status(404).send({error: `Game with this ID is not found. ${gameId}`})
            return null
        }
        return game
    }
}

export default GamesController