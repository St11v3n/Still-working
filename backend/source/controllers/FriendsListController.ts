import * as express from "express"
import {db} from "../db.ts"
import Utillities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"

const FriendsListController = {
    async create(req: express.Request, res: express.Response) {

        const requiredFields = ["FriendsListID", "id", "FriendID", "Status"]

        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send ({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }

        const newFriendsList = {
            FriendsListID: uuidv7(),
            id: uuidv7(),
            FriendID: uuidv7(),
            Status: req.body.Status
            
        }

        const createdFriendsList = await db.friendslists.create(newFriendsList)

        return res
        .location(`${Utillities.getBaseUrl(req)}/friendslists/${createdFriendsList.FriendsListID}`)
        .send({"OK":"OK"})
        .status(201);


    },

    
}

export default FriendsListController;