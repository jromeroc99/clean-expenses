import { Bank } from "../../../domain/entities/bank.js"
import { Color } from "../../../domain/value-objects/color.js"
import { AppError } from "../../errors.js"
import { BankRepository } from "../../ports/bank-repository.js"
import { UserRepository } from "../../ports/user-repository.js"
import { fail, Result } from "../../../shared/result.js"

interface CreateBankInput {
    idUser: number
    name: string
    initialBalance: number
    color: string
}

export class CreateBank {
    constructor(
        private bankRepository: BankRepository,
        private userRepository: UserRepository,
    ) {}

    async execute(input: CreateBankInput): Promise<Result<Bank, AppError>> {
        const userResult = await this.userRepository.findById(input.idUser)
        if (!userResult.success) {
            return fail(new AppError(`User with id ${input.idUser} not found`))
        }

        return this.bankRepository.create({
            idUser: input.idUser,
            name: input.name,
            initialBalance: input.initialBalance,
            currentBalance: input.initialBalance,
            color: new Color(input.color),
            createdAt: new Date(),
            updatedAt: new Date(),
        })
    }
}
