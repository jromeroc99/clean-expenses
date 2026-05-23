import { scrypt, randomBytes, timingSafeEqual } from "node:crypto"
import { promisify } from "node:util"
import { PasswordHasher } from "../../application/ports/password-hasher.js"

const scryptAsync = promisify(scrypt)

const SALT_LENGTH = 16
const KEY_LENGTH = 64
const SEPARATOR = ":"

export class CryptoPasswordHasher implements PasswordHasher {
    async hash(password: string): Promise<string> {
        const salt = randomBytes(SALT_LENGTH).toString("hex")
        const key = await scryptAsync(password, salt, KEY_LENGTH) as Buffer
        return `${salt}${SEPARATOR}${key.toString("hex")}`
    }

    async verify(password: string, hash: string): Promise<boolean> {
        const [salt, storedKey] = hash.split(SEPARATOR)
        const storedKeyBuffer = Buffer.from(storedKey, "hex")
        const derivedKey = await scryptAsync(password, salt, KEY_LENGTH) as Buffer
        return timingSafeEqual(storedKeyBuffer, derivedKey)
    }
}
