import { AppError } from "../../errors.js"
import { UserRepository } from "../../ports/user-repository.js"
import { Result } from "../../../shared/result.js"

export class DeleteUser {
    constructor(private userRepository: UserRepository) {}

    async execute(idUser: number): Promise<Result<void, AppError>> {
        const result = await this.userRepository.findById(idUser)
        if (!result.success) return result

        return this.userRepository.delete(idUser)
    }
}
