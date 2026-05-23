import { Bank } from "../../../domain/entities/bank.js"
import { AppError } from "../../errors.js"
import { BankRepository } from "../../ports/bank-repository.js"
import { Result } from "../../../shared/result.js"

export class GetBank {
    constructor(private bankRepository: BankRepository) {}

    async execute(idBank: number): Promise<Result<Bank, AppError>> {
        return this.bankRepository.findById(idBank)
    }
}
