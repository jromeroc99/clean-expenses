import { Category } from "../../../domain/entities/category.js"
import { Color } from "../../../domain/value-objects/color.js"
import { AppError } from "../../errors.js"
import { CategoryRepository } from "../../ports/category-repository.js"
import { Result } from "../../../shared/result.js"

interface UpdateCategoryInput {
    idCategory: number
    name: string
    description?: string
    color: string
    icon: string
    isInversion: boolean
    isTransfer: boolean
}

export class UpdateCategory {
    constructor(private categoryRepository: CategoryRepository) {}

    async execute(input: UpdateCategoryInput): Promise<Result<void, AppError>> {
        const result = await this.categoryRepository.findById(input.idCategory)
        if (!result.success) return result

        const category = result.data
        const updated = new Category({
            ...category,
            name: input.name,
            description: input.description,
            color: new Color(input.color),
            icon: input.icon,
            isInversion: input.isInversion,
            isTransfer: input.isTransfer,
            updatedAt: new Date(),
        })

        return this.categoryRepository.update(updated)
    }
}
