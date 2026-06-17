import { Response } from 'express'
import { db } from '../db'
import { tasks } from '../db/schema'
import { eq } from 'drizzle-orm'
import { AuthRequest } from '../middleware/auth'

export const getTasks = async (req: AuthRequest, res: Response) => {
    const userTasks = await db.select().from(tasks).where(eq(tasks.userId, req.userId!))
    res.json({ task: userTasks })
}

export const createTask = async (req: AuthRequest, res: Response) => {
    const { title } = req.body

    const [newTask] = await db.insert(tasks).values({
        title,
        userId: req.userId!
    }).returning()

    res.status(201).json({ task: newTask })
}

export const updateTask = async (req: AuthRequest, res: Response) => {
    const { id } = req.params
    const { title, completed } = req.body

    const [updatedTask] = await db.update(tasks)
        .set({ title, completed })
        .where(eq(tasks.id, parseInt(id)))
        .returning()

    res.json({ task: updatedTask })
}

export const deleteTask = async (req: AuthRequest, res: Response) => {
    const { id } = req.params

    await db.delete(tasks).where(eq(tasks.id, parseInt(id)))

    res.json({ message: 'Task deleted' })
}