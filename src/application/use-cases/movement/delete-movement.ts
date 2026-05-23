import { AppError } from "../../errors.js"
import { MovementRepository } from "../../ports/movement-repository.js"
import { Result } from "../../../shared/result.js"

export class DeleteMovement {
    constructor(
        private movementRepository: MovementRepository,
    ) {}

    async execute(idMovement: number): Promise<Result<void, AppError>> {
        const result = await this.movementRepository.findById(idMovement)
        if (!result.success) return result

        const deleteResult = await this.movementRepository.delete(idMovement)
        if (!deleteResult.success) return deleteResult

        return deleteResult
    }
}
