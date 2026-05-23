import { AppError } from "../../errors.js"
import { CategoryRepository } from "../../ports/category-repository.js"
import { Result } from "../../../shared/result.js"

export class DeleteCategory {
    constructor(private categoryRepository: CategoryRepository) {}

    async execute(idCategory: number): Promise<Result<void, AppError>> {
        const result = await this.categoryRepository.findById(idCategory)
        if (!result.success) return result

        return this.categoryRepository.delete(idCategory)
    }
}
