import * as express from 'express';
import {db} from '../db.ts';
import Utilities from './Utilities.ts';
import {v7 as uuidv7} from 'uuid';
import {User} from '../models/User.ts';


const UsersController = {
    async create(req: express.Request, res: express.Response) {
        const requiredFields = ["UserName", "EmailAddress", "Password", "PasswordConfirmation"]
        const missingFields = requiredFields.filter(field => !req.body[field])
        if (missingFields.length > 0) {
            return res.status(400)
            .send(
                {error: "Some or all parameters missing", 
                    missing: missingFields
                }
            )
        }

        if (req.body.Password !== req.body.PasswordConfirmation) {
            return res.status(400)
            .send(
                {
                    error: "Password and PasswordConfirmation do not match"
                }
            )
        }

        const passwordHASH = await Utilities.givePassword(req.body.Password)

        const result = await db.users.create({
            id: uuidv7(),
            UserName: req.body.UserName,
            EmailAddress: req.body.EmailAddress,
            UserStatus: "unverified",
            PasswordHash: passwordHASH
        })

        return res.location(`${Utilities.getBaseUrl(req)}/users/${result.id}`).sendStatus(201)
    },
    // kõikide kasutajate mõningase info meetod
    async getall(req: express.Request, res: express.Response) {
        if (!res.locals.userId) {
            return res.status(403).send({
                error: "Access denied"
            })
            const handler = await db.users.findByPk(res.locals.userId)
            if (handler?.UserStatus === "admin"){
                const users = await db.users.findAll();
                return res.status(200).send(
                    users.map(
                        ({id, UserName, EmailAddress, UserStatus}) => 
                            {return {id, UserName, EmailAddress, UserStatus}}
                    )
                )
            }
            else 
            {
                const users = [handler!]
                return res.status(200).send(
                    users.map(
                        ({id, UserName, EmailAddress, UserStatus}) => 
                            {return {id, UserName, EmailAddress, UserStatus}}
                    )
                )
            }         
            if (!handler){
                return res.status(403).send({
                    error: "Access denied"
                })
            }
        }  
    },
    async getById(req: express.Request, res: express.Response){
        if (!res.locals.userId) {
            return res.status(403).send({error: "Access denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler){
            return res.status(403).send({error: "Access denied"})
        }
        if(handler?.UserStatus !== "admin"){
            const user = await db.users.findByPk(res.locals.userId)
            return res.status(200).send(user)
        }
        else {
            const user = await UsersController.getUser(req, res)
            if (!user){
                return
            }
            return res.status(200).send(user)
        }
    },
    async getUser(req: express.Request, res: express.Response){
        let userId: string = req.params.id as string
        const user = await db.users.findByPk(userId)
        if (!user){
            res.status(404).send({
                error: `User with id does not exist: ${userId}`
            })
            return null
        }
        return user
    }
    
}

export default UsersController