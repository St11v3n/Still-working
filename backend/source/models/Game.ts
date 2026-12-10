import type {UUID} from "node:crypto";
import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes, CreationOptional, Sequelize} from "sequelize";
import type {Json} from "sequelize/lib/utils"

export class Game extends Model<InferAttributes<Game>, InferCreationAttributes<Game>>
{
    //musthave
    
    declare GameType: string;
    declare PlayerCount: number;
    declare SessionType: string;
    declare GameLength: number;
    declare AdminID: string;

    //canhave
    declare GameID : CreationOptional<string>; 

    //dbhas
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>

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
                allowNull: false,
                defaultValue: "Game"
            },

            PlayerCount: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 1
            },

            SessionType: {
                type: DataTypes.STRING,
                allowNull: false,
                defaultValue: "Public"
            },

            GameLength: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0
            },

            AdminID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                allowNull: true
            },
            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE
        },

        {
            sequelize,
            modelName: "Game"
        }
    )
    return Game;
}