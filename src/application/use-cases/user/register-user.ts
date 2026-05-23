import { User } from "../../../domain/entities/user.js"
import { AppError } from "../../errors.js"
import { UserRepository } from "../../ports/user-repository.js"
import { PasswordHasher } from "../../ports/password-hasher.js"
import { fail, Result } from "../../../shared/result.js"

interface RegisterUserInput {
    name: string
    surname: string
    email: string
    password: string
}

export class RegisterUser {
    constructor(
        private userRepository: UserRepository,
        private passwordHasher: PasswordHasher,
    ) {}

    async execute(input: RegisterUserInput): Promise<Result<User, AppError>> {
        const existing = await this.userRepository.findByEmail(input.email)
        if (existing.success) {
            return fail(new AppError("Email already in use"))
        }

        const passwordHash = await this.passwordHasher.hash(input.password)

        return this.userRepository.create({
            name: input.name,
            surname: input.surname,
            email: input.email,
            passwordHash,
            isAdmin: false,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date(),
        })
    }
}
