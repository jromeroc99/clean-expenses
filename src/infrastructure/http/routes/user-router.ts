import { Router } from "express"
import { container } from "../../../composition/container.js"

export const userRouter = Router()

userRouter.post("/register", async (req, res) => {
    const result = await container.registerUser.execute(req.body)
    if (!result.success) return res.status(400).json({ error: result.error.message })
    return res.status(201).json(result.data)
})

userRouter.post("/login", async (req, res) => {
    const result = await container.loginUser.execute(req.body)
    if (!result.success) return res.status(401).json({ error: result.error.message })
    return res.json(result.data)
})

userRouter.delete("/:id", async (req, res) => {
    const result = await container.deleteUser.execute(Number(req.params.id))
    if (!result.success) return res.status(404).json({ error: result.error.message })
    return res.status(204).send()
})
