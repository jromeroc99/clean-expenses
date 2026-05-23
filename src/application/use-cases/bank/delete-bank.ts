import { AppError } from "../../errors.js"
import { BankRepository } from "../../ports/bank-repository.js"
import { Result } from "../../../shared/result.js"

export class DeleteBank {
    constructor(private bankRepository: BankRepository) {}

    async execute(idBank: number): Promise<Result<void, AppError>> {
        const result = await this.bankRepository.findById(idBank)
        if (!result.success) return result

        return this.bankRepository.delete(idBank)
    }
}
