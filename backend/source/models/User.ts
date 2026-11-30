import type { CreateAxiosDefaults } from "axios";
import { tr } from "framer-motion/client";
import { DataTypes, Model} from "sequelize";
import type { InferAttributes, InferCreationAttributes, CreationOptional, Sequelize } from "sequelize";

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
    declare UserName: string;
    declare PasswordHash: string;
    declare EmailAddress: string;

    //can have V}IVAD olla, aga ei pea 
    declare id: CreationOptional<string>
    declare SignupDate: CreationOptional<string>
    declare UserStatus: CreationOptional<string>
    declare UserCollectionID: CreationOptional<string | null>
    declare ReviewListID: CreationOptional<string | null>
    declare UserCommentsIDs: CreationOptional<string | null>

    //süsteeemi väljad, tekivad automaatselt
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>

}
export default function initUserModel(sequelize: Sequelize){
    User.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4, //Genereerib uue id
            primaryKey: true
        },
        UserName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        PasswordHash: {
            type: DataTypes.STRING,
            allowNull: false
        },
        SignupDate: {
            type: DataTypes.DATEONLY,
            defaultValue:DataTypes.NOW,
        },
        UserStatus: {
            type: DataTypes.STRING,
            defaultValue:"unverified",
        },
        UserCollectionID: {
            type: DataTypes.STRING,
            defaultValue:true,
        },
        ReviewListID: {
            type: DataTypes.STRING,
            defaultValue:true,
        },
        EmailAddress: {
            type: DataTypes.STRING,
            allowNull: false
        },
        UserCommentsIDs: {
            type: DataTypes.STRING,
            allowNull: true
        },
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE
    },
    {
        sequelize,
        modelName: "User",
    })

    return User 
}