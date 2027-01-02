import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes, CreationOptional, Sequelize} from "sequelize";

export class LobbyPlayer extends Model<InferAttributes<LobbyPlayer>, InferCreationAttributes<LobbyPlayer>>
{
    //musthave
    declare UserID: string
    declare GameLobbyID: string
    //canhave
    declare LobbyPlayerID: CreationOptional<string>
    //dbhas
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
}

export default function initLobbyPlayerModel (sequelize: Sequelize) {

    LobbyPlayer.init(
        {
            LobbyPlayerID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },

            UserID: {
                type: DataTypes.UUID,
                allowNull: false
            },
            GameLobbyID: {
                type: DataTypes.UUID,
                allowNull: false
            },

            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE
        },

        {
            sequelize,
            modelName: "LobbyPlayer"
        }
    )
    return LobbyPlayer
}