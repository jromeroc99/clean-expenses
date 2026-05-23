import { Movement } from "../../../domain/entities/movement.js"
import { AppError } from "../../errors.js"
import { MovementRepository } from "../../ports/movement-repository.js"
import { BankRepository } from "../../ports/bank-repository.js"
import { CategoryRepository } from "../../ports/category-repository.js"
import { fail, Result } from "../../../shared/result.js"

interface CreateMovementInput {
    idCategory: number
    idBank: number
    concept: string
    amount: number
    date: Date
}

export class CreateMovement {
    constructor(
        private movementRepository: MovementRepository,
        private bankRepository: BankRepository,
        private categoryRepository: CategoryRepository,
    ) {}

    async execute(input: CreateMovementInput): Promise<Result<Movement, AppError>> {
        const bankResult = await this.bankRepository.findById(input.idBank)
        if (!bankResult.success) {
            return bankResult
        }

        const categoryResult = await this.categoryRepository.findById(input.idCategory)
        if (!categoryResult.success) {
            return categoryResult
        }


        return this.movementRepository.create(
            {
                idCategory: input.idCategory,
                idBank: input.idBank,
                concept: input.concept,
                amount: input.amount,
                date: input.date,
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        )
    }
}
