import { Router } from "express"
import { container } from "../../../composition/container.js"

export const categoryRouter = Router()

categoryRouter.post("/", async (req, res) => {
    const result = await container.createCategory.execute(req.body)
    if (!result.success) return res.status(400).json({ error: result.error.message })
    return res.status(201).json(result.data)
})

categoryRouter.get("/:id", async (req, res) => {
    const result = await container.getCategory.execute(Number(req.params.id))
    if (!result.success) return res.status(404).json({ error: result.error.message })
    return res.json(result.data)
})

categoryRouter.put("/:id", async (req, res) => {
    const result = await container.updateCategory.execute({ idCategory: Number(req.params.id), ...req.body })
    if (!result.success) return res.status(400).json({ error: result.error.message })
    return res.status(204).send()
})

categoryRouter.delete("/:id", async (req, res) => {
    const result = await container.deleteCategory.execute(Number(req.params.id))
    if (!result.success) return res.status(404).json({ error: result.error.message })
    return res.status(204).send()
})
