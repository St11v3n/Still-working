import type express from "express"
import authRoutes from "./authRoutes.ts"
import usersRoutes from "./usersRoutes.ts"
import gamesRoutes from "./gamesRoutes.ts"
import playersRoutes from "./playersRoutes.ts"
import gamesessionsRoutes from "./gamesessionsRoutes.ts"
import leaderboardsRoutes from "./leaderboardsRoutes.ts"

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

    //player routes
    app.use("/players", (req, res, next) => {next()}, playersRoutes)

    //gamesession routes
    app.use("/gamesessions", (req, res, next) => {next()}, gamesessionsRoutes)

    //leaderboard routes
    app.use("/leaderboards", (req, res, next) => {next()}, leaderboardsRoutes)
}