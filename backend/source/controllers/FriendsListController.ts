import * as express from "express"
import {db} from "../db.ts"
import Utillities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"

const FriendsListController = {
    async create(req: express.Request, res: express.Response) {

        const requiredFields = ["id", "FriendID", "Status"]

        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }

        const newFriendsList = {
            FriendsListID: uuidv7(),
            id: req.body.id,
            FriendID: req.body.FriendID,
            Status: req.body.Status
            
        }

        const createdFriendsList = await db.friendslists.create(newFriendsList)

        return res
        .location(`${Utillities.getBaseUrl(req)}/friendslists/${createdFriendsList.FriendsListID}`)
        .send({"OK":"OK"})
        .status(201);


    },

    async getall(req: express.Request, res: express.Response) {
        const friendslists = await db.friendslists.findAll();
        return res.status(200).send(
            friendslists.map(
                ({FriendsListID, id, FriendID, Status}) => 
                    {return{FriendsListID, id, FriendID, Status}}
            )
        )
    },

    async getById(req: express.Request, res: express.Response) {
        const friendslist = await FriendsListController.getFriendsList(req, res)
        if (!friendslist) {
            return
        }
        return res.status(200).send(friendslist)
    },

    async getFriendsList(req: express.Request, res: express.Response) {
        let friendslistID: string = req.params.FriendsListID as string
        const friendslist = await db.friendslists.findByPk(friendslistID)
        if (!friendslist) {
            res.status(404).send({error:`FriendsList with this ID is not found. ${friendslistID}`})
            return null
        }
        return friendslist
    }
    
}

export default FriendsListController;