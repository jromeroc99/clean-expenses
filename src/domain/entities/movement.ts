
export interface MovementProps {
    idMovement: number
    idCategory: number
    idBank: number
    concept: string
    amount: number
    date: Date
    createdAt: Date
    updatedAt: Date
}

export class Movement {
    idMovement: number
    idCategory: number
    idBank: number
    concept: string
    amount: number
    date: Date
    createdAt: Date
    updatedAt: Date

    constructor(props: MovementProps) {
        this.idMovement = props.idMovement
        this.idCategory = props.idCategory
        this.idBank = props.idBank
        this.concept = props.concept
        this.amount = props.amount
        this.date = props.date
        this.createdAt = props.createdAt
        this.updatedAt = props.updatedAt
    }


}