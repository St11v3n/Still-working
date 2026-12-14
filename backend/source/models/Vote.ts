import { tr } from "framer-motion/client";
import { DataTypes, Model} from "sequelize";
import type { InferAttributes, InferCreationAttributes, CreationOptional, Sequelize } from "sequelize";

export class Vote extends Model<InferAttributes<Vote>, InferCreationAttributes<Vote>>
{
    declare VoteID: CreationOptional<string>
    declare VoteType: string
    declare VoteOutcome: string
    declare VoteOptions: string
    declare MinVotes: number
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
            allowNull: false
        },
        VoteOutcome: {
            type: DataTypes.STRING,
            allowNull: false
        },
        VoteOptions: {
            type: DataTypes.STRING,
            allowNull: false
        },
        MinVotes: {
            type: DataTypes.NUMBER,
            allowNull: false
        },
        UserID: {
            type: DataTypes.STRING,
            allowNull: false
        },
        TargetUserID: {
            type: DataTypes.STRING,
            allowNull: true
        },
        GameSessionID: {
            type: DataTypes.STRING,
            allowNull: false
        },
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE

    },
    {
        sequelize,
        modelName: "Vote",
    })
}