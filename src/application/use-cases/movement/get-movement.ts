import { Movement } from "../../../domain/entities/movement.js"
import { AppError } from "../../errors.js"
import { MovementRepository } from "../../ports/movement-repository.js"
import { Result } from "../../../shared/result.js"

export class GetMovement {
    constructor(private movementRepository: MovementRepository) {}

    async execute(idMovement: number): Promise<Result<Movement, AppError>> {
        return this.movementRepository.findById(idMovement)
    }
}
