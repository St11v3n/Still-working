import type {UUID} from "node:crypto";
import {DataTypes, Model, UUIDV4} from "sequelize";
import type { InferAttributes, InferCreationAttributes, CreationOptional, Sequelize } from "sequelize";

export class FriendsList extends Model<InferAttributes<FriendsList>, InferCreationAttributes<FriendsList>>
{
    //musthave
    declare id: string;
    declare Status: string;
    declare FriendID: string;

    //canhave
    declare FriendsListID: CreationOptional<string>;
    

    //dbhas
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

export default function initFriendsListModel(sequelize: Sequelize)
{
    FriendsList.init(
        {
            FriendsListID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true  
            },

            id: {
                type: DataTypes.UUID,
                allowNull: false
            },

            FriendID: {
                type: DataTypes.UUID,
                allowNull: false
            },

            Status: {
                type: DataTypes.STRING,
                allowNull: false
            },

            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE





        },
        
        {
            sequelize,
            modelName: "FriendsList"
        }
    )
    return FriendsList;
}