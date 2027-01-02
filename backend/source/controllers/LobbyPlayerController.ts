import * as express from "express"
import {db} from "../db.ts"
import Utillities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"

const LobbyPlayerController = {
    async create(req: express.Request, res: express.Response) {
        //check content
        const requiredFields = ["PlayerID", "GameLobbyID"]

        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }
        const newLobbyPlayer = {
            LobbyPlayerID: uuidv7(),
            UserID: res.locals.userId,
            GameLobbyID: req.body.GameLobbyID
        }

        const createdLobbyPlayer = await db.lobbyplayers.create(newLobbyPlayer)

        return res
        .location(`${Utillities.getBaseUrl(req)}/lobbyplayers/${createdLobbyPlayer.LobbyPlayerID}`)
        .send({"OK":"OK"})
        .status(201);
    },

    async getall(req: express.Request, res: express.Response) {
        const lobbyPlayers = await db.lobbyplayers.findAll();
        return res.status(200).send(
            lobbyPlayers.map(
                ({LobbyPlayerID, UserID, GameLobbyID}) => 
                    {return{LobbyPlayerID, UserID, GameLobbyID}}
            )
        )
    },

    async getById(req: express.Request, res: express.Response) {
        const lobbyPlayer = await LobbyPlayerController.getLobbyPlayer(req, res)
        if (!lobbyPlayer) {
            return
        }
        return res.status(200).send(lobbyPlayer)
    },



    async getLobbyPlayer(req: express.Request, res: express.Response) {
        let lobbyPlayerId: string = req.params.lobbyPlayerId as string
        const lobbyPlayer = await db.lobbyplayers.findByPk(lobbyPlayerId)
        if (!lobbyPlayer) {
            res.status(404).send({error: `LobbyPlayer with this ID not found. ${lobbyPlayerId}`})
        }
        return lobbyPlayer
    }
}

export default LobbyPlayerController