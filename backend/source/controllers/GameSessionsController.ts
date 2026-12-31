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
            GameID: req.body.GameID,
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

    async modifyById(req: express.Request, res:express.Response) {
        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})            
        }

        const requiredFields = ["GameID","LeaderboardID", "Start_Time", "End_Time"]
        const missingFields = requiredFields.filter(field => !req.body[field])

        if(missingFields.length > 0) {
            return res.status(400)
            .send({
                    error:"Missing parameters, please review data",
                    missing: missingFields
                })
        }

        const gamesessionToBeModified = await GameSessionsController.getGameSession(req, res)
        if (!gamesessionToBeModified) {
            return res.status(404).send({error: `GameSession with this ID is not found. ${req.params.GameSessionID}`})
        }

        const modifiedGameSession = {
            GameID: req.body.GameID || gamesessionToBeModified.GameID,
            LeaderboardID: req.body.LeaderboardID || gamesessionToBeModified.LeaderboardID,
            Start_Time: gamesessionToBeModified.Start_Time,
            End_Time: req.body.End_Time || gamesessionToBeModified.End_Time,
            updatedAt: new Date()
        }

        await db.gamesessions.update(modifiedGameSession, 
            {where: 
                {GameSessionID:req.params.GameSessionID}
            })

        return res.location(`${Utillities.getBaseUrl(req)}/gamesessions/${gamesessionToBeModified}`)
        .status(201)
        .send(modifiedGameSession)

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
        if (!req.params.GameSessionID) {
            return res.status(400).send({error:"No GameSessionID provided."})
        }

        const gamesessionToBeDeleted = await GameSessionsController.getGameSession(req, res)
        if (!gamesessionToBeDeleted) {
            return;
        }
        await gamesessionToBeDeleted.destroy();
        return res.status(204).send({error:"No content"})
    },

    async modifyById_Only_When_Start_Time_Is_Earlier_Than_End_Time(req: express.Request, res: express.Response) {
        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})            
        }

        const requiredFields = ["GameID","LeaderboardID", "Start_Time", "End_Time"]
        const missingFields = requiredFields.filter(field => !req.body[field])

        if(missingFields.length > 0) {
            return res.status(400)
            .send({
                    error:"Missing parameters, please review data",
                    missing: missingFields
                })
        }

        const gamesessionToBeModified = await GameSessionsController.getGameSession(req, res)
        if (!gamesessionToBeModified) {
            return;
        }

        if (new Date(req.body.End_Time)  < new Date(gamesessionToBeModified.Start_Time) )
        {
            return res.status(400).send({error: "End time cant be earlier than start time."})
        }

        const modifiedGameSession = {
            GameID: req.body.GameID || gamesessionToBeModified.GameID,
            LeaderboardID: req.body.LeaderboardID || gamesessionToBeModified.LeaderboardID,
            Start_Time: gamesessionToBeModified.Start_Time,
            End_Time: req.body.End_Time || gamesessionToBeModified.End_Time,
            updatedAt: new Date()
        }

        await db.gamesessions.update(modifiedGameSession, 
            {where: 
                {GameSessionID:req.params.GameSessionID}
            })

        return res.location(`${Utillities.getBaseUrl(req)}/gamesessions/${gamesessionToBeModified}`)
        .status(201)
        .send(modifiedGameSession)

    },


    async getGameSession(req: express.Request, res: express.Response) {
        let gamesessionID: string = req.params.GameSessionID as string
        const gamesession = await db.gamesessions.findByPk(gamesessionID)
        if (!gamesession) {
            res.status(404).send({error:`GameSession with this ID is not found. ${gamesessionID}`})
            return null
        }
        return gamesession
    }

    
    
}

export default GameSessionsController