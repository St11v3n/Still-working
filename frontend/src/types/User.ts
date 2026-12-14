export interface UserSummary {
    id: string
    UserName: string
    EmailAddress: string
    UserStatus: string
}
export interface User extends UserSummary {
    SignupDate: string,
    UserCollectionID: string| null,
    UserCommentsIDs: string | null,
}
export interface UserRegister {
    UserName: string,
    EmailAddress: string
    UserStatus: string | null
    Password: string 
    PasswordConfirmed: string | null
    SignupDate: Date
    UserCollectionID: string | null
    ReviewListID: string | null
}