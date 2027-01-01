import * as express from "express"
import { db } from "../db.ts"
import Utilities from "../controllers/Utilities.ts"
import { v7 as uuidv7 } from "uuid"
import { GameLobby } from "../models/GameLobby.ts"

const GameLobbyController = {
    async create(req: express.Request, res: express.Response) {
        //check content
        const requiredFields = ["GameID", "ChatLogID", "AdminID", "LeaderboardID"]

        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }

        const newGameLobby = {
            GameLobbyID: uuidv7(),
            GameID: req.body.GameID,
            ChatLogID: req.body.ChatLogID,
            AdminID: req.body.AdminID,
            LeaderboardID: req.body.LeaderboardID
        }

        const createdGameLobby = await db.gamelobby.create(newGameLobby)

        return res
            .location(`${Utilities.getBaseUrl(req)}/gamelobby/${createdGameLobby.GameLobbyID}`)
            .send({"OK":"OK"})
            .status(201);
    },

    async getall(req: express.Request, res: express.Response) {
        const gamelobbies = await db.gamelobby.findAll();
        return res.status(200).send(
            gamelobbies.map(
                ({GameLobbyID, UserName, PlayerCount}) => 
                {return{GameLobbyID, UserName, PlayerCount}}
            )
        )
    },

    async getById(req: express.Request, res: express.Response) {
        const gamelobby = await GameLobbyController.getGameLobby(req, res)
        if (!gamelobby) {
            return
        }
        return res.status(200).send(gamelobby)
    },

    async getGameLobby(req: express.Request, res: express.Response) {
        let gameLobbyId: string = req.params.id as string
        const gameLobby = await db.gamelobby.findByPk(gameLobbyId)
        if (!gameLobby) {
            res.status(404).send({error: `Game Lobby with ID is not found ${gameLobbyId}`})
            return null
        }
        return gameLobby
    }
}

export default GameLobbyController