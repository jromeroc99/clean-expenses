import { Movement } from "../../../domain/entities/movement.js"
import { AppError } from "../../errors.js"
import { MovementRepository } from "../../ports/movement-repository.js"
import { BankRepository } from "../../ports/bank-repository.js"
import { Result } from "../../../shared/result.js"

interface UpdateMovementInput {
    idMovement: number
    concept: string
    amount: number
    date: Date
}

export class UpdateMovement {
    constructor(
        private movementRepository: MovementRepository,
        private bankRepository: BankRepository,
    ) {}

    async execute(input: UpdateMovementInput): Promise<Result<void, AppError>> {
        const result = await this.movementRepository.findById(input.idMovement)
        if (!result.success) return result

        const movement = result.data

        const updated = new Movement({
            ...movement,
            concept: input.concept,
            amount: input.amount,
            date: input.date,
            updatedAt: new Date(),
        })

        const updateResult = await this.movementRepository.update(updated)
        if (!updateResult.success) return updateResult


        return updateResult
    }
}
