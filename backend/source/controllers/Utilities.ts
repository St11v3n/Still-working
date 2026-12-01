import express from "express"
import bcrypt from "bcrypt"

const Utilities = {
    async givePassword(password: string): Promise<string> {
        const saltRounds = 10
        return await bcrypt.hash(password, saltRounds)
    },
    async letMeIn(givenPassword: string, givenHash: string):Promise<boolean> {
        return await bcrypt.compare(givenPassword, givenHash)
    },
    async getBaseUrl(req: express.Request): Promise<string> {
        return `${req.protocol}://${req.get("host")}`
    }
}

export default Utilities