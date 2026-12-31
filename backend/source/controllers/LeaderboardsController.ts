import * as express from "express"
import {db} from "../db.ts"
import Utillities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import { Leaderboard } from "../models/Leaderboard.ts"


const LeaderboardsController = {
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
        const requiredFields = ["id", "GameID", "Rank", "Score"]

        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }
        const newLeaderboard = {
            id: req.body.id,
            GameID: req.body.GameID,
            Rank: req.body.Rank,
            Score: req.body.Score
        }

        const createdLeaderboard = await db.leaderboards.create(newLeaderboard)

        return res
        .location(`${Utillities.getBaseUrl(req)}/leaderboards/${createdLeaderboard.LeaderboardID}`)
        .send({"OK":"OK"})
        .status(201);
    },

    async getall(req: express.Request, res: express.Response) {
        const leaderboards = await db.leaderboards.findAll();
        return res.status(200).send(
            leaderboards.map(
                ({ LeaderboardID, id, GameID, Rank, Score}) => 
                    {return{LeaderboardID, id, GameID, Rank, Score}}
            )
        )
    },

    async getById(req: express.Request, res: express.Response) {
        const leaderboard = await LeaderboardsController.getLeaderboard(req, res)
        if (!leaderboard) {
            return
        }
        return res.status(200).send(leaderboard)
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

        const requiredFields = ["id","GameID", "Rank", "Score"]
        const missingFields = requiredFields.filter(field => !req.body[field])

        if(missingFields.length > 0) {
            return res.status(400)
            .send({
                    error:"Missing parameters, please review data",
                    missing: missingFields
                })
        }

        const leaderboardToBeModified = await LeaderboardsController.getLeaderboard(req, res)
        if (!leaderboardToBeModified) {
            return res.status(404).send({error: `Leaderboard with this ID is not found. ${req.params.LeaderboardID}`})
        }

        const modifiedLeaderboard = {
            id: req.body.id || leaderboardToBeModified.id,
            GameID: req.body.GameID || leaderboardToBeModified.GameID,
            Rank: req.body.Rank || leaderboardToBeModified.Rank,
            Score: req.body.Score || leaderboardToBeModified.Score,
            updatedAt: new Date()
        }

        await db.leaderboards.update(modifiedLeaderboard, 
            {where: 
                {LeaderboardID:req.params.LeaderboardID}
            })

        return res.location(`${Utillities.getBaseUrl(req)}/leaderboards/${leaderboardToBeModified}`)
        .status(201)
        .send(modifiedLeaderboard)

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
        if (!req.params.LeaderboardID) {
            return res.status(400).send({error:"No LeaderboardID provided."})
        }

        const leaderboardToBeDeleted = await LeaderboardsController.getLeaderboard(req, res)
        if (!leaderboardToBeDeleted) {
            return;
        }
        await leaderboardToBeDeleted.destroy();
        return res.status(204).send({error:"No content"})
    },

    async tie_ranks_to_highest_scores(req: express.Request, res: express.Response) {

        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error:"Access Denied, missing credentials"})
        }

        const leaderboards = await db.leaderboards.findAll({where: {GameID: req.params.GameID}, order: [["Score", "DESC"]]});

        if (leaderboards.length === 0)
        {
            return res.status(404).send({error: "No leaderboards found."})
        }
        
        let rank = 1;

        for (const leaderboard of leaderboards)
        {
            leaderboard.Rank = rank;

            await leaderboard.save();

            rank += 1;
        }

        return res.status(200).send(leaderboards);
    },

    async getLeaderboard(req: express.Request, res: express.Response) {
        let leaderboardID: string = req.params.LeaderboardID as string
        const leaderboard = await db.leaderboards.findByPk(leaderboardID)
        if (!leaderboard) {
            res.status(404).send({error:`Leaderboard with this ID is not found. ${leaderboardID}`})
            return null
        }
        return leaderboard
    }


    
}

export default LeaderboardsController