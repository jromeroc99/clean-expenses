import express from "express"
import { userRouter } from "./routes/user-router.js"
import { bankRouter } from "./routes/bank-router.js"
import { categoryRouter } from "./routes/category-router.js"
import { movementRouter } from "./routes/movement-router.js"

export const app = express()

app.use(express.json())

app.get("/", (_req, res) => {
    return res.send("Hello World!")
})

app.use("/users", userRouter)
app.use("/banks", bankRouter)
app.use("/categories", categoryRouter)
app.use("/movements", movementRouter)
