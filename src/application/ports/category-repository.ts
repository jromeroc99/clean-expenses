import { Category } from "../../domain/entities/category.js"
import { Result } from "../../shared/result.js"
import { AppError } from "../errors.js"


export interface CategoryRepository {
    findById(idCategory: number): Promise<Result<Category, AppError>>
    create(category: Omit<Category, 'idCategory'>): Promise<Result<Category, AppError>>
    update(category: Category): Promise<Result<void, AppError>>
    delete(idCategory: number): Promise<Result<void, AppError>>
}