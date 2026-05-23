import { Category } from "../../../domain/entities/category.js"
import { AppError } from "../../errors.js"
import { CategoryRepository } from "../../ports/category-repository.js"
import { Result } from "../../../shared/result.js"

export class GetCategory {
    constructor(private categoryRepository: CategoryRepository) {}

    async execute(idCategory: number): Promise<Result<Category, AppError>> {
        return this.categoryRepository.findById(idCategory)
    }
}
