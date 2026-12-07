import type {UUID} from "node:crypto";
import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes, CreationOptional, Sequelize} from "sequelize";
import type {Json} from "sequelize/lib/utils"

export class Game extends Model<InferAttributes<Game>, InferCreationAttributes<Game>>
{
    //musthave
    declare GameID : string
    declare GameType: string;
    declare PlayerCount: number;
    declare SessionType: string;
    declare GameLength: number;
    declare AdminID: string;

    //canhave


    //dbhas


}

export default function initGameModel(sequelize: Sequelize) {
    Game.init (
        {
            GameID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },

            GameType: {
                type: DataTypes.STRING,
                allowNull: false
            },

            PlayerCount: {
                type: DataTypes.NUMBER,
                allowNull: false
            },

            SessionType: {
                type: DataTypes.STRING,
                allowNull: false
            },

            GameLength: {
                type: DataTypes.NUMBER,
                allowNull: false
            },

            AdminID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: false
            }
        },

        {
            sequelize,
            modelName: "Game"
        }
    )
    return Game;
}