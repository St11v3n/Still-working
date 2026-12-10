import type express from "express"
import authRoutes from "./authRoutes.ts"
import usersRoutes from "./usersRoutes.ts"
import gamesRoutes from "./gamesRoutes.ts"
import friendslistRoutes from "./friendslistRoutes.ts"

export default (app: express.Application): void => {
    //globaalne error 500
    app.use(
        (req, res, next) => {next();}
    )
    //autoriseerimise routid asuvad siin
    app.use("/authentication", (req, res, next) => {next();}, authRoutes);

    app.use("/users", (req, res, next) => {next()}, usersRoutes);

    //game routes
    app.use("/games", (req, res, next) => {next()}, gamesRoutes)

    //friendslist routes
    app.use("/friendslist", (req, res, next) => {next()}, friendslistRoutes)

}