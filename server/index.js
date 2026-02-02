import express from 'express';
import cors from 'cors';
import connectToDatabase from './database/database.js';
import usuario from './routes/user.js'
import auth from './routes/auth.js'
connectToDatabase()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/users', usuario)
app.use('/api/auth', auth)
app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`)
})