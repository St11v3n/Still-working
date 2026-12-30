import * as express from "express"
import {db} from "../db.ts"
import Utillities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import { GameSession } from "../models/GameSession.ts"

const GameSessionsController = {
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
        const requiredFields = ["GameID", "LeaderboardID"]

        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }
        const newGameSession = {
            GameID: uuidv7(),
            LeaderboardID: req.body.LeaderboardID,
            Start_Time: new Date(),
            End_Time: null
        }

        const createdGameSession = await db.gamesessions.create(newGameSession)

        return res
        .location(`${Utillities.getBaseUrl(req)}/gamesessions/${createdGameSession.GameSessionID}`)
        .send({"OK":"OK"})
        .status(201);
    },

    async getall(req: express.Request, res: express.Response) {
        const gamesessions = await db.gamesessions.findAll();
        return res.status(200).send(
            gamesessions.map(
                ({GameSessionID, GameID, LeaderboardID, Start_Time, End_Time}) => 
                    {return{GameSessionID, GameID, LeaderboardID, Start_Time, End_Time}}
            )
        )
    },

    async getById(req: express.Request, res: express.Response) {
        const gamesession = await GameSessionsController.getGameSession(req, res)
        if (!gamesession) {
            return
        }
        return res.status(200).send(gamesession)
    },

    async getGameSession(req: express.Request, res: express.Response) {
        let gamesessionID: string = req.params.GameSessionID as string
        const gamesession = await db.gamesessions.findByPk(gamesessionID)
        if (!gamesession) {
            res.status(404).send({error:`Player with this ID is not found. ${gamesessionID}`})
            return null
        }
        return gamesession
    }
    
}

export default GameSessionsController