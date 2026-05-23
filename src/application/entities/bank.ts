import { Color } from "../value-objects/color.js"

interface BankProps {
    idBank: number
    idUser: number
    name: string
    initialBalance: number
    currentBalance: number
    color: Color
    createdAt: Date
    updatedAt: Date
}

export class Bank {
    idBank: number
    idUser: number
    name: string
    initialBalance: number
    currentBalance: number
    color: Color
    createdAt: Date
    updatedAt: Date

    constructor(props: BankProps) {

        this.idBank = props.idBank
        this.idUser = props.idUser
        this.name = props.name
        this.initialBalance = props.initialBalance
        this.currentBalance = props.currentBalance
        this.color = props.color
        this.createdAt = props.createdAt
        this.updatedAt = props.updatedAt
    }
}