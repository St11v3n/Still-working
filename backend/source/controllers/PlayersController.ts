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

    async modifyById(req: express.Request, res:express.Response) {
        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})            
        }

        const requiredFields = ["id","GameSessionID","HeartsLeft"]
        const missingFields = requiredFields.filter(field => req.body[field] === undefined || req.body[field] === null)

        if(missingFields.length > 0) {
            return res.status(400)
            .send({
                    error:"Missing parameters, please review data",
                    missing: missingFields
                })
        }

        const playerToBeModified = await PlayersController.getPlayer(req, res)
        if (!playerToBeModified) {
            return res.status(404).send({error: `Player with this ID is not found. ${req.params.PlayerID}`})
        }

        const modifiedPlayer = {
            id: req.body.id || playerToBeModified.id,
            GameSessionID: req.body.GameSessionID || playerToBeModified.GameSessionID,
            HeartsLeft: req.body.HeartsLeft ?? playerToBeModified.HeartsLeft,
            updatedAt: new Date()
        }

        await db.players.update(modifiedPlayer, 
            {where: 
                {PlayerID:req.params.PlayerID}
            })

        return res.location(`${Utillities.getBaseUrl(req)}/players/${playerToBeModified}`)
        .status(201)
        .send(modifiedPlayer)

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
        if (!req.params.PlayerID) {
            return res.status(400).send({error:"No PlayerID provided."})
        }

        const playerToBeDeleted = await PlayersController.getPlayer(req, res)
        if (!playerToBeDeleted) {
            return;
        }
        await playerToBeDeleted.destroy();
        return res.status(204).send({error:"No content"})
    },

    async delete_Player_With_Zero_Hearts(req: express.Request, res: express.Response) {
        const player = await PlayersController.getPlayer(req, res)

        if (!player) {
            return
        }

        if (player.HeartsLeft === undefined || player.HeartsLeft === null)
        {
            return res.status(400).send({error: "No HeartsLeft provided."})
        }

        if (player.HeartsLeft <= 0)
        {
            await player.destroy()

            return res.status(204).send({error: "No hearts left."})
        }

        else
        {
            return res.status(400).send({error: "Player still has hearts."})
        }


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