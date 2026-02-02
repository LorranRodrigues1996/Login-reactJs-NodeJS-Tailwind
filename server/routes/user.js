import express from 'express'
import { cadastrarUsuario } from "../controllers/registerController.js";
const router = express.Router()

router.post('/cadastrar', cadastrarUsuario)

export default router