import { User } from "../../../domain/entities/user.js"
import { AppError } from "../../errors.js"
import { UserRepository } from "../../ports/user-repository.js"
import { PasswordHasher } from "../../ports/password-hasher.js"
import { ok, fail, Result } from "../../../shared/result.js"

interface LoginUserInput {
    email: string
    password: string
}

export class LoginUser {
    constructor(
        private userRepository: UserRepository,
        private passwordHasher: PasswordHasher,
    ) {}

    async execute(input: LoginUserInput): Promise<Result<User, AppError>> {
        const result = await this.userRepository.findByEmail(input.email)
        if (!result.success) {
            return fail(new AppError("Invalid credentials"))
        }

        const user = result.data
        if (!user.isActive) {
            return fail(new AppError("User account is disabled"))
        }

        const valid = await this.passwordHasher.verify(input.password, user.passwordHash)
        if (!valid) {
            return fail(new AppError("Invalid credentials"))
        }

        return ok(user)
    }
}
