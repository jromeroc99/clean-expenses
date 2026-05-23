import { Router } from "express"
import { container } from "../../../composition/container.js"

export const movementRouter = Router()

movementRouter.post("/", async (req, res) => {
    const body = { ...req.body, date: new Date(req.body.date) }
    const result = await container.createMovement.execute(body)
    if (!result.success) return res.status(400).json({ error: result.error.message })
    return res.status(201).json(result.data)
})

movementRouter.get("/:id", async (req, res) => {
    const result = await container.getMovement.execute(Number(req.params.id))
    if (!result.success) return res.status(404).json({ error: result.error.message })
    return res.json(result.data)
})

movementRouter.put("/:id", async (req, res) => {
    const body = { idMovement: Number(req.params.id), ...req.body, date: new Date(req.body.date) }
    const result = await container.updateMovement.execute(body)
    if (!result.success) return res.status(400).json({ error: result.error.message })
    return res.status(204).send()
})

movementRouter.delete("/:id", async (req, res) => {
    const result = await container.deleteMovement.execute(Number(req.params.id))
    if (!result.success) return res.status(404).json({ error: result.error.message })
    return res.status(204).send()
})
