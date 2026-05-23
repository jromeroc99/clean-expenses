import { User } from "../../domain/entities/user.js"
import { Result } from "../../shared/result.js"
import { AppError } from "../errors.js"


export interface UserRepository {
    findById(idUser: number): Promise<Result<User, AppError>>
    findByEmail(email: string): Promise<Result<User, AppError>>
    create(user: Omit<User, 'idUser'>): Promise<Result<User, AppError>>
    update(user: User): Promise<Result<void, AppError>>
    delete(idUser: number): Promise<Result<void, AppError>>
}