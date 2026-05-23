import { Category } from "../../../domain/entities/category.js"
import { Color } from "../../../domain/value-objects/color.js"
import { AppError } from "../../errors.js"
import { CategoryRepository } from "../../ports/category-repository.js"
import { UserRepository } from "../../ports/user-repository.js"
import { fail, Result } from "../../../shared/result.js"

interface CreateCategoryInput {
    idUser: number
    name: string
    description?: string
    color: string
    icon: string
    isInversion: boolean
    isTransfer: boolean
}

export class CreateCategory {
    constructor(
        private categoryRepository: CategoryRepository,
        private userRepository: UserRepository,
    ) {}

    async execute(input: CreateCategoryInput): Promise<Result<Category, AppError>> {
        const userResult = await this.userRepository.findById(input.idUser)
        if (!userResult.success) {
            return userResult
        }

        return this.categoryRepository.create({
            idUser: input.idUser,
            name: input.name,
            description: input.description,
            color: new Color(input.color),
            icon: input.icon,
            isInversion: input.isInversion,
            isTransfer: input.isTransfer,
            createdAt: new Date(),
            updatedAt: new Date(),
        })
    }
}
