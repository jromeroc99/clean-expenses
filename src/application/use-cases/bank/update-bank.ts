import { Bank } from "../../../domain/entities/bank.js"
import { Color } from "../../../domain/value-objects/color.js"
import { AppError } from "../../errors.js"
import { BankRepository } from "../../ports/bank-repository.js"
import { fail, Result } from "../../../shared/result.js"

interface UpdateBankInput {
    idBank: number
    name: string
    color: string
}

export class UpdateBank {
    constructor(private bankRepository: BankRepository) {}

    async execute(input: UpdateBankInput): Promise<Result<void, AppError>> {
        const result = await this.bankRepository.findById(input.idBank)
        if (!result.success) return result

        const bank = result.data
        const updated = new Bank({
            ...bank,
            name: input.name,
            color: new Color(input.color),
            updatedAt: new Date(),
        })

        return this.bankRepository.update(updated)
    }
}
