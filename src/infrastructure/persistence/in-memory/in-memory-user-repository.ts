import { User } from "../../../domain/entities/user.js"
import { AppError } from "../../../application/errors.js"
import { UserRepository } from "../../../application/ports/user-repository.js"
import { ok, fail, Result } from "../../../shared/result.js"

export class InMemoryUserRepository implements UserRepository {
    private users = new Map<number, User>()
    private nextId = 1

    async findById(idUser: number): Promise<Result<User, AppError>> {
        const user = this.users.get(idUser)
        if (!user) return fail(new AppError(`User with id ${idUser} not found`))
        return ok(user)
    }

    async findByEmail(email: string): Promise<Result<User, AppError>> {
        const user = [...this.users.values()].find(u => u.email === email)
        if (!user) return fail(new AppError(`User with email ${email} not found`))
        return ok(user)
    }

    async create(props: Omit<User, 'idUser'>): Promise<Result<User, AppError>> {
        const user = new User({ ...props, idUser: this.nextId++ })
        this.users.set(user.idUser, user)
        return ok(user)
    }

    async update(user: User): Promise<Result<void, AppError>> {
        if (!this.users.has(user.idUser)) {
            return fail(new AppError(`User with id ${user.idUser} not found`))
        }
        this.users.set(user.idUser, user)
        return ok(undefined)
    }

    async delete(idUser: number): Promise<Result<void, AppError>> {
        if (!this.users.has(idUser)) {
            return fail(new AppError(`User with id ${idUser} not found`))
        }
        this.users.delete(idUser)
        return ok(undefined)
    }
}
