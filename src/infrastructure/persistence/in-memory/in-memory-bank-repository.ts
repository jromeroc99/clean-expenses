import { Bank } from "../../../domain/entities/bank.js"
import { AppError } from "../../../application/errors.js"
import { BankRepository } from "../../../application/ports/bank-repository.js"
import { ok, fail, Result } from "../../../shared/result.js"

export class InMemoryBankRepository implements BankRepository {
    private banks = new Map<number, Bank>()
    private nextId = 1

    async findById(idBank: number): Promise<Result<Bank, AppError>> {
        const bank = this.banks.get(idBank)
        if (!bank) return fail(new AppError(`Bank with id ${idBank} not found`))
        return ok(bank)
    }

    async create(props: Omit<Bank, 'idBank'>): Promise<Result<Bank, AppError>> {
        const bank = new Bank({ ...props, idBank: this.nextId++ })
        this.banks.set(bank.idBank, bank)
        return ok(bank)
    }

    async update(bank: Bank): Promise<Result<void, AppError>> {
        if (!this.banks.has(bank.idBank)) {
            return fail(new AppError(`Bank with id ${bank.idBank} not found`))
        }
        this.banks.set(bank.idBank, bank)
        return ok(undefined)
    }

    async delete(idBank: number): Promise<Result<void, AppError>> {
        if (!this.banks.has(idBank)) {
            return fail(new AppError(`Bank with id ${idBank} not found`))
        }
        this.banks.delete(idBank)
        return ok(undefined)
    }
}
