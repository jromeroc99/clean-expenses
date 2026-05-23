export interface userProps {
    idUser: number
    name: string
    surname: string
    email: string
    passwordHash: string
    isAdmin: boolean
    isActive: boolean
    createdAt: Date
    updatedAt: Date
}

export class User {
    idUser: number
    name: string
    surname: string
    email: string
    passwordHash: string
    isAdmin: boolean
    isActive: boolean
    createdAt: Date
    updatedAt: Date

    constructor(props: userProps) {
        this.idUser = props.idUser
        this.name = props.name
        this.surname = props.surname
        this.email = props.email
        this.passwordHash = props.passwordHash
        this.isAdmin = props.isAdmin
        this.isActive = props.isActive
        this.createdAt = props.createdAt
        this.updatedAt = props.updatedAt
    }
}