import {Sequelize, DataTypes} from "sequelize"

//modelpaths
import UserModel from "./models/User.ts"
import GameModel from "./models/Game.ts"
import PlayerModel from "./models/Player.ts"
import GameSessionModel from "./models/GameSession.ts"
import LeaderboardModel from "./models/Leaderboard.ts"
import GameLobby from "./models/GameLobby.ts"
import LobbyPlayer from "./models/LobbyPlayer.ts"

const sequelize = new Sequelize(
    process.env.DB_NAME!,
    process.env.DB_USERNAME!,
    process.env.DB_PASSWORD!,
    {
        host: process.env.DB_HOSTNAME!,
        dialect: "mariadb",
        logging: console.log
    }
)

//andmebaasiühendus
const connect = async (): Promise<void> => {
    try {
        await sequelize.authenticate();
        console.log("Connection established")
    } catch (error) {
        console.log("db connection error", error)
    }
}

//mudeli registratsioon
const _User = UserModel(sequelize)
const _Game = GameModel(sequelize)
const _Player = PlayerModel(sequelize)
const _GameSession = GameSessionModel(sequelize)
const _Leaderboard = LeaderboardModel(sequelize)
const _GameLobby = GameLobby(sequelize)
const _LobbyPlayer = LobbyPlayer(sequelize)
//andmebaasi instants ja seostused

const db = {
    Sequelize, sequelize,
     //(modelobj)
     users: _User,
     games: _Game,
     players: _Player,
     gamesessions: _GameSession,
     leaderboards: _Leaderboard,
     gamelobby: _GameLobby,
     lobbyplayers: _LobbyPlayer
}

const sync = async(): Promise<void> => {
    await sequelize.sync({alter:true})
    console.log("Synchornization comp1337")
}

export {db, sync, connect}