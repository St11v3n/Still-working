import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes, CreationOptional, Sequelize} from "sequelize";
import type {Json} from "sequelize/lib/utils"

export class Game extends Model<InferAttributes<Game>, InferCreationAttributes<Game>>
{
    //musthave
    declare GameID : UUID
    declare GameType: string;
    declare PlayerCount: int;
    declare SessionType: string;
    declare GameLength: int;
    declare AdminID: UUIDV4;

    //canhave


    //dbhas


}

export default function initGameModel(sequelize: Sequelize) {
    Game.init (

    )
}