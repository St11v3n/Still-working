import { tr } from "framer-motion/client";
import { DataTypes, Model} from "sequelize";
import type { InferAttributes, InferCreationAttributes, CreationOptional, Sequelize } from "sequelize";

export class Vote extends Model<InferAttributes<Vote>, InferCreationAttributes<Vote>>
{
    declare VoteType: string
    declare VoteOutcome: string
    declare MinVotes: number
    
    declare VoteID: CreationOptional<string>
    declare VoteOptions: CreationOptional<string>
    declare UserID: CreationOptional<string>
    declare TargetUserID: CreationOptional<string | null>
    declare GameSessionID: CreationOptional<string>

    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
}

export default function initVoteModel(sequelize: Sequelize) {
    Vote.init({
        VoteID: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        VoteType: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "Kick"
        },
        VoteOutcome: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "Successful"
        },
        VoteOptions: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "Options"
        },
        MinVotes: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1
        },
        UserID: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: DataTypes.UUIDV4
        },
        TargetUserID: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: DataTypes.UUIDV4
        },
        GameSessionID: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: DataTypes.UUIDV4
        },
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE

    },
    {
        sequelize,
        modelName: "Vote",
    })
    return Vote;
}