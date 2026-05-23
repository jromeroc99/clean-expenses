import { Category } from "../../../domain/entities/category.js"
import { AppError } from "../../../application/errors.js"
import { CategoryRepository } from "../../../application/ports/category-repository.js"
import { ok, fail, Result } from "../../../shared/result.js"

export class InMemoryCategoryRepository implements CategoryRepository {
    private categories = new Map<number, Category>()
    private nextId = 1

    async findById(idCategory: number): Promise<Result<Category, AppError>> {
        const category = this.categories.get(idCategory)
        if (!category) return fail(new AppError(`Category with id ${idCategory} not found`))
        return ok(category)
    }

    async create(props: Omit<Category, 'idCategory'>): Promise<Result<Category, AppError>> {
        const category = new Category({ ...props, idCategory: this.nextId++ })
        this.categories.set(category.idCategory, category)
        return ok(category)
    }

    async update(category: Category): Promise<Result<void, AppError>> {
        if (!this.categories.has(category.idCategory)) {
            return fail(new AppError(`Category with id ${category.idCategory} not found`))
        }
        this.categories.set(category.idCategory, category)
        return ok(undefined)
    }

    async delete(idCategory: number): Promise<Result<void, AppError>> {
        if (!this.categories.has(idCategory)) {
            return fail(new AppError(`Category with id ${idCategory} not found`))
        }
        this.categories.delete(idCategory)
        return ok(undefined)
    }
}
