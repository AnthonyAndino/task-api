import express from 'express'
import usersRouter from './routes/users'
import tasksRouter from './routes/tasks'
import { logger } from './middleware/logger'


const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(logger)

app.get('/', (req, res) => {
    res.json({ message: 'API is running' })
})

app.use('/users', usersRouter)
app.use('/tasks', tasksRouter)
app.use('/tasks', tasksRouter)

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})