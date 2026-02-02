import { login, verify } from "../controllers/authController.js";
import express from 'express'
const router = express.Router();
import { VerificaUsuario } from "../middlewares/authMiddlware.js";
router.post("/login", login)
router.get("/verify", VerificaUsuario, verify)

export default router;