import { Bank } from "../../domain/entities/bank.js"
import { Result } from "../../shared/result.js"
import { AppError } from "../errors.js"


export interface BankRepository {
    findById(idBank: number): Promise<Result<Bank, AppError>>
    create(bank: Omit<Bank, 'idBank'>): Promise<Result<Bank, AppError>>
    update(bank: Bank): Promise<Result<void, AppError>>
    delete(idBank: number): Promise<Result<void, AppError>>
}