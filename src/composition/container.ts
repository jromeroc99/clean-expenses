import { InMemoryUserRepository } from "../infrastructure/persistence/in-memory/in-memory-user-repository.js"
import { InMemoryBankRepository } from "../infrastructure/persistence/in-memory/in-memory-bank-repository.js"
import { InMemoryCategoryRepository } from "../infrastructure/persistence/in-memory/in-memory-category-repository.js"
import { InMemoryMovementRepository } from "../infrastructure/persistence/in-memory/in-memory-movement-repository.js"
import { CryptoPasswordHasher } from "../infrastructure/security/crypto-password-hasher.js"

import { RegisterUser } from "../application/use-cases/user/register-user.js"
import { LoginUser } from "../application/use-cases/user/login-user.js"
import { DeleteUser } from "../application/use-cases/user/delete-user.js"

import { CreateBank } from "../application/use-cases/bank/create-bank.js"
import { GetBank } from "../application/use-cases/bank/get-bank.js"
import { UpdateBank } from "../application/use-cases/bank/update-bank.js"
import { DeleteBank } from "../application/use-cases/bank/delete-bank.js"

import { CreateCategory } from "../application/use-cases/category/create-category.js"
import { GetCategory } from "../application/use-cases/category/get-category.js"
import { UpdateCategory } from "../application/use-cases/category/update-category.js"
import { DeleteCategory } from "../application/use-cases/category/delete-category.js"

import { CreateMovement } from "../application/use-cases/movement/create-movement.js"
import { GetMovement } from "../application/use-cases/movement/get-movement.js"
import { UpdateMovement } from "../application/use-cases/movement/update-movement.js"
import { DeleteMovement } from "../application/use-cases/movement/delete-movement.js"

const userRepository = new InMemoryUserRepository()
const bankRepository = new InMemoryBankRepository()
const categoryRepository = new InMemoryCategoryRepository()
const movementRepository = new InMemoryMovementRepository()

const passwordHasher = new CryptoPasswordHasher()

export const container = {
    registerUser: new RegisterUser(userRepository, passwordHasher),
    loginUser: new LoginUser(userRepository, passwordHasher),
    deleteUser: new DeleteUser(userRepository),

    createBank: new CreateBank(bankRepository, userRepository),
    getBank: new GetBank(bankRepository),
    updateBank: new UpdateBank(bankRepository),
    deleteBank: new DeleteBank(bankRepository),

    createCategory: new CreateCategory(categoryRepository, userRepository),
    getCategory: new GetCategory(categoryRepository),
    updateCategory: new UpdateCategory(categoryRepository),
    deleteCategory: new DeleteCategory(categoryRepository),

    createMovement: new CreateMovement(movementRepository, bankRepository, categoryRepository),
    getMovement: new GetMovement(movementRepository),
    updateMovement: new UpdateMovement(movementRepository),
    deleteMovement: new DeleteMovement(movementRepository),
}
