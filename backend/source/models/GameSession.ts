import type {UUID} from "node:crypto";
import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes, CreationOptional, Sequelize} from "sequelize";
import type {Json} from "sequelize/lib/utils"

export class GameSession extends Model<InferAttributes<GameSession>, InferCreationAttributes<GameSession>>
{
    //musthave
    declare GameID : string
    declare LeaderboardID : string
    declare Start_Time : Date
    

    //canhave
    declare GameSessionID : CreationOptional<string>; 
    declare End_Time : CreationOptional<Date | null>

    //dbhas
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>

}

export default function initGameSessionModel(sequelize: Sequelize) {
    GameSession.init (
        {
            GameSessionID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },

            GameID: {
                type: DataTypes.UUID,
                allowNull: false
            },

            LeaderboardID: {
                type: DataTypes.UUID,
                allowNull: false
            },

            Start_Time: {
                type: DataTypes.DATE,
                allowNull: false
            },

            End_Time: {
                type: DataTypes.DATE,
                allowNull: true
            },

            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE
        },

        {
            sequelize,
            modelName: "GameSession"
        }
    )
    return GameSession
}