import { Movement } from "../../domain/entities/movement.js"
import { Result } from "../../shared/result.js"
import { AppError } from "../errors.js"


export interface MovementRepository {
    findById(idMovement: number): Promise<Result<Movement, AppError>>
    create(movement: Omit<Movement, 'idMovement'>): Promise<Result<Movement, AppError>>
    update(movement: Movement): Promise<Result<void, AppError>>
    delete(idMovement: number): Promise<Result<void, AppError>>
}