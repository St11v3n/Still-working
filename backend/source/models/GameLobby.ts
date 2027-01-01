import type {UUID} from "node:crypto";
import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes, CreationOptional, Sequelize} from "sequelize";
import type {Json} from "sequelize/lib/utils"

export class GameLobby extends Model<InferAttributes<GameLobby>, InferCreationAttributes<GameLobby>>
{
    //musthave
    declare GameID : string;
    declare ChatLogID : string;
    declare AdminID : string;
    declare LeaderboardID : string;
    declare UserName: CreationOptional<string>;
    declare PlayerCount: CreationOptional<number>;

    //canhave
    declare GameLobbyID : CreationOptional<string>;

    //dbhas
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;

}

export default function initGameLobbyModel(sequelize: Sequelize) {
    GameLobby.init (
        {
            GameLobbyID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },

            GameID:{
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                allowNull: true
            },

            ChatLogID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                allowNull: true
            },

            AdminID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                allowNull: true
            },

            LeaderboardID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                allowNull: true
            },

            UserName: {
                type: DataTypes.STRING,
                allowNull: false
            },

            PlayerCount: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 1
            },
            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE
        },

        {
            sequelize,
            modelName: "GameLobby"
        }
    )
    return GameLobby;
}