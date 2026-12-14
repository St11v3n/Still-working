import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import { v7 as uuidv7} from "uuid"
import { Vote } from "../models/Vote.ts"
import { error } from "node:console"

const VotesController = {
    async create(req: express.Request, res: express.Response) {
        const requiredFields = ["VoteType", "VoteOutcome", "MinVotes"]
        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }
        const newVote = {
            VoteID: uuidv7(),
            VoteType: req.body.VoteType,
            VoteOutcome: req.body.VoteOutcome,
            VoteOptions: req.body.VoteOptions,
            MinVotes: req.body.MinVotes,
            UserID: uuidv7(),
            TargetUserID: uuidv7(),
            GameSessionID: uuidv7()
        }

        const createdVote = await db.votes.create(newVote)

        return res
        .location(`${Utilities.getBaseUrl(req)}/votes/${createdVote}`)
        .send({"OK":"OK"})
        .status(201);
    },

    async getall(req: express.Request, res: express.Response) {
        const votes = await db.votes.findAll();
        return res.status(200).send(
            votes.map(
                ({VoteType, VoteOutcome, MinVotes, UserID, TargetUserID}) =>
                {return{VoteType, VoteOutcome, MinVotes, UserID, TargetUserID}}
            )
        )
    },

    async getById(req: express.Request, res: express.Response) {
        const vote = await VotesController.getVote(req, res)
        if (!vote) {
            return
        }
        return res.status(200).send(vote)
    },

    async getVote(req: express.Request, res: express.Response) {
        let voteId: string = req.params.VoteID as string
        const vote = await db.votes.findByPk(voteId)
        if (!vote) {
            res.status(404).send({error: `Vote with this ID is not found. ${voteId}`})
        }
        return vote
    },

    async modifyById(req: express.Request, res: express.Response){
        //must be admin
        if (!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus != "admin") {
            return res.status(403).send({error: "You don't have permission to modify this Vote"})
        }

        const requiredFields = ["VoteType", "VoteOutcome", "MinVotes"]
        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }

        const voteToBeModified = await VotesController.getVote(req, res)
        if (!voteToBeModified) {
            return res.status(404).send({error:`Vote with this ID is not found. ${req.params.VoteID}`})
        }

        const modifiedVote = {
            VoteType: req.body.VoteType || voteToBeModified.VoteType,
            VoteOutcome: req.body.VoteOutcome || voteToBeModified.VoteOutcome,
            VoteOptions: req.body.VoteOptions || voteToBeModified.VoteOptions
            
        }

        await db.votes.update(modifiedVote,
            {where:
                {VoteID:req.params.VoteID}
            }
        )
        return res.location(`${Utilities.getBaseUrl(req)}/votes/${voteToBeModified}`)
        .status(201)
        .send(modifiedVote)
    }
}

export default VotesController