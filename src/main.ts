import { app } from "./infrastructure/http/app.js"

const PORT = process.env.PORT ?? 3000

app.listen(PORT, () => {
    console.log(`Server running on: http://localhost:${PORT}`)
})
