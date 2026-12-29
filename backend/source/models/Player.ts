
import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes, CreationOptional, Sequelize} from "sequelize";


export class Player extends Model<InferAttributes<Player>, InferCreationAttributes<Player>>
{
    //musthave
    declare id: string
    declare GameSessionID: string
    declare HeartsLeft: number

    //canhave
    declare PlayerID: CreationOptional<string>

    //dbhas
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
}

export default function initPlayerModel (sequelize: Sequelize) {

    Player.init(
        {
            PlayerID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },

            id: {
                type: DataTypes.UUID,
                allowNull: false
            },

            GameSessionID: {
                type: DataTypes.UUID,
                allowNull: false
            },

            HeartsLeft: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE
        },

        {
            sequelize,
            modelName: "Player"
        }




    

    )
    return Player;
}