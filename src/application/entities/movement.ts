import { DomainError } from "../errors.js"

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
        this.validateConcept(props.concept)

        this.idMovement = props.idMovement
        this.idCategory = props.idCategory
        this.idBank = props.idBank
        this.concept = props.concept
        this.amount = props.amount
        this.date = props.date
        this.createdAt = props.createdAt
        this.updatedAt = props.updatedAt
    }

    isIncome(): boolean {
        return this.amount > 0
    }

    validateConcept(concept: string): void {
        if (concept.trim().length <= 3) {
            throw new DomainError("Concept must be longer than 3 characters")
        }
    }
}