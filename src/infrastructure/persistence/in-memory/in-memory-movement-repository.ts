import { Movement, MovementProps } from "../../../domain/entities/movement.js"
import { AppError } from "../../../application/errors.js"
import { MovementRepository } from "../../../application/ports/movement-repository.js"
import { ok, fail, Result } from "../../../shared/result.js"

export class InMemoryMovementRepository implements MovementRepository {
    private movements = new Map<number, Movement>()
    private nextId = 1

    async findById(idMovement: number): Promise<Result<Movement, AppError>> {
        const movement = this.movements.get(idMovement)
        if (!movement) return fail(new AppError(`Movement with id ${idMovement} not found`))
        return ok(movement)
    }


    async create(props: Omit<MovementProps, 'idMovement'>): Promise<Result<Movement, AppError>> {
        const movement = new Movement({ ...props, idMovement: this.nextId++ })
        this.movements.set(movement.idMovement, movement)

        return ok(movement)
    }

    async update(movement: Movement): Promise<Result<void, AppError>> {
        if (!this.movements.has(movement.idMovement)) {
            return fail(new AppError(`Movement with id ${movement.idMovement} not found`))
        }
        this.movements.set(movement.idMovement, movement)
        return ok(undefined)
    }

    async delete(idMovement: number): Promise<Result<void, AppError>> {
        if (!this.movements.has(idMovement)) {
            return fail(new AppError(`Movement with id ${idMovement} not found`))
        }
        this.movements.delete(idMovement)
        return ok(undefined)
    }
}
