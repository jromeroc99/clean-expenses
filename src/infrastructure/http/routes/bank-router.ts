import { Router } from "express"
import { container } from "../../../composition/container.js"

export const bankRouter = Router()

bankRouter.post("/", async (req, res) => {
    const result = await container.createBank.execute(req.body)
    if (!result.success) return res.status(400).json({ error: result.error.message })
    return res.status(201).json(result.data)
})

bankRouter.get("/:id", async (req, res) => {
    const result = await container.getBank.execute(Number(req.params.id))
    if (!result.success) return res.status(404).json({ error: result.error.message })
    return res.json(result.data)
})

bankRouter.put("/:id", async (req, res) => {
    const result = await container.updateBank.execute({ idBank: Number(req.params.id), ...req.body })
    if (!result.success) return res.status(400).json({ error: result.error.message })
    return res.status(204).send()
})

bankRouter.delete("/:id", async (req, res) => {
    const result = await container.deleteBank.execute(Number(req.params.id))
    if (!result.success) return res.status(404).json({ error: result.error.message })
    return res.status(204).send()
})
