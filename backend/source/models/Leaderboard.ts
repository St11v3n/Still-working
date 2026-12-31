import type {UUID} from "node:crypto";
import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes, CreationOptional, Sequelize} from "sequelize";
import type {Json} from "sequelize/lib/utils"

export class Leaderboard extends Model<InferAttributes<Leaderboard>, InferCreationAttributes<Leaderboard>>
{
    //musthave
    declare UserID : string
    declare GameID : string
    declare Rank : number
    declare Score : number
    

    //canhave
    declare LeaderboardID: CreationOptional<string>

    //dbhas
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>

}

export default function initLeaderboardModel(sequelize: Sequelize) {
    Leaderboard.init (
        {
            LeaderboardID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },

            UserID: {
                type: DataTypes.UUID,
                allowNull: false
            },

            GameID: {
                type: DataTypes.UUID,
                allowNull: false
            },

            Rank: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            Score: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE
        },

        {
            sequelize,
            modelName: "Leaderboard"
        }
    )
    return Leaderboard
}