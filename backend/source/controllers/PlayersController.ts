import * as express from "express"
import {db} from "../db.ts"
import Utillities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import {Player} from "../models/Player.ts"

const PlayersController = {
    async create(req: express.Request, res: express.Response) {

        //check content
        const requiredFields = ["id", "GameSessionID", "HeartsLeft"]

        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }
        const newPlayer = {
            PlayerID: uuidv7(),
            id: req.body.id,
            GameSessionID: req.body.GameSessionID,
            HeartsLeft: req.body.HeartsLeft
            
        }

        const createdPlayer = await db.players.create(newPlayer)

        return res
        .location(`${Utillities.getBaseUrl(req)}/players/${createdPlayer.PlayerID}`)
        .send({"OK":"OK"})
        .status(201);
    },

    async getall(req: express.Request, res: express.Response) {
        const players = await db.players.findAll();
        return res.status(200).send(
            players.map(
                ({PlayerID, id, GameSessionID, HeartsLeft}) => 
                    {return{PlayerID, id, GameSessionID, HeartsLeft}}
            )
        )
    },

    async getById(req: express.Request, res: express.Response) {
        const player = await PlayersController.getPlayer(req, res)
        if (!player) {
            return
        }
        return res.status(200).send(player)
    },

    async getPlayer(req: express.Request, res: express.Response) {
        let playerID: string = req.params.PlayerID as string
        const player = await db.players.findByPk(playerID)
        if (!player) {
            res.status(404).send({error:`Player with this ID is not found. ${playerID}`})
            return null
        }
        return player
    }
    
}

export default PlayersController