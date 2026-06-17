import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { db } from '../db'
import { users } from '../db/schema'
import { eq } from 'drizzle-orm'

export const register = async (req: Request, res: Response) => {
    const { email, password } = req.body
    
    const existingUser = await db.select().from(users).where(eq(users.email, email))

    if (existingUser.length > 0) {
        res.status(400).json({ error: 'User already exists' })
        return
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const [newUser] = await db.insert(users).values({
        email,
        password: hashedPassword
    }).returning({ id: users.id, email: users.email })

    res.status(201).json({ user: newUser })
}

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body

    const [user] = await db.select().from(users).where(eq(users.email, email))

    if (!user) {
        res.status(401).json({ error: 'Invalid credentials' })
        return
    }

    const isValid = await bcrypt.compare(password, user.password)

    if (!isValid) {
        res.status(401).json({ error: 'Invalid credentials' })
        return
    }

    const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET!,
        { expiresIn: '7d' }
    )

    res.json({ token })
}
