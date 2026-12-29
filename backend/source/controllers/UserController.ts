import * as express from 'express';
import {db} from '../db.ts';
import Utilities from './Utilities.ts';
import {v7 as uuidv7} from 'uuid';
import {User} from '../models/User.ts';
import { error } from 'node:console';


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
            UserStatus:  req.body.UserStatus || "unverified" ,
            PasswordHash: passwordHASH
        })

        return res.location(`${Utilities.getBaseUrl(req)}/users/${result.id}`).sendStatus(201)
    },
    // kõikide kasutajate mõningase info meetod
    async getall(req: express.Request, res: express.Response) {
        //kas userid on puudu
        if (!res.locals.userId) {
            console.log("no id")
            return res.status(403).send({error:"Access Denied"})
        }
        //kas user on leitav
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access Denied"})
        }
        //kui on admin
        if(handler?.UserStatus === "admin"){
            const users = await db.users.findAll();
            return res.status(200).send(
                users.map(
                    ({id, UserName, UserStatus, EmailAddress}) => 
                        {return {id, UserName, UserStatus, EmailAddress}}
                )
            )
            
        }
        else //kui on tavakasutaja
        {
            console.log("is account")
            const users = [handler]
            return res.status(200).send(
                users.map(
                    ({id, UserName, UserStatus, EmailAddress}) => 
                        {return {id, UserName, UserStatus, EmailAddress}}
                ))
                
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
    async modifyById(req: express.Request, res: express.Response){
        if(req.params.id !== res.locals.userId){
            return res.status(403).send({error: "Access denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        const requiredFields = ['UserName', 'EmailAddress', 'Password', 'PasswordConfirmation']
        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send({
                error: "Some or all parameters missing",
                missing: missingFields
            })
        }

        if (!req.params.id) {
            return res.status(400).send({error: "No id provided."})
        }

        let userToBeModified
        if (handler?.UserStatus === "admin") {
            userToBeModified = await UsersController.getUser(req, res) as User
        }
        else {
            userToBeModified = await db.users.findByPk(res.locals.userId)
        }

        if (!req.body){
            return res.status(400).send({error: "No data supplied, user data left unchanged."})
        }
        const modifiedUser = {
            UserName: req.body.UserName || userToBeModified!.UserName, 
            PasswordHash: userToBeModified!.PasswordHash,
            EmailAddress: req.body.EmailAddress || userToBeModified!.EmailAddress,
            SignupDate: userToBeModified!.SignupDate,
            UserStatus: userToBeModified!.UserStatus,
            UserCollectionID: req.body.UserCollectionID || userToBeModified!.UserCollectionID,
            UserCommentsIDs: req.body.UserCommentsIDs || userToBeModified!.UserCommentsIDs,
            ReviewListID: req.body.UserCommentsIDs || userToBeModified!.UserCommentsIDs,
            updatedAt: new Date()
        }

        if ((req.body.Password && handler?.UserStatus !== "admin") || req.params.id === res.locals.userId) {
            if (req.body.Password !== req.body.PasswordConfirmation) {
                return res.status(400).send({error: "Passwords do not match, please retype."})
            }
            else {
                const newHASH = await Utilities.givePassword(req.body.Password)
                modifiedUser.PasswordHash = newHASH
            }
        } else {
            return res.status(403).send({error: "Admin cannot modify users password"})
        }

        await db.users.update(modifiedUser, {
            where: {
                id: req.params.id
            }
        })
        return res.location(`${Utilities.getBaseUrl(req)}/users/${userToBeModified}`)
        .status(201).send(modifiedUser)
    },

    async deletedById(req: express.Request, res: express.Response){
        if (!res.locals.userId) {
            return res.status(403).send({error: "Access denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)

        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access denied, Credentials insufficient"})
        }
        const userToBeDeleted = await UsersController.getUser(req, res)
        if(!userToBeDeleted) {
            return
        }
        if(userToBeDeleted.id === res.locals.userId){
            return res.status(403).send({error:"Cannot delete yourself"})
        }
        else {
            await userToBeDeleted.destroy();
            return res.status(204).send({error:"No content"})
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