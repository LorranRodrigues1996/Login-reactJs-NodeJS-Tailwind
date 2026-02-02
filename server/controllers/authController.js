import User from "../models/User.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt';


const login = async (req, res) => {
    console.log("Acessou a função login()")
    try {
        const { email, senha } = req.body

        const user = await User.findOne({email})

        if(!email || !senha){
            return res.status(400).json({success: false, message: "Os dados são obrigatórios"})
        }
        if(!user){
            return res.status(400).json({sucess: false, message: "E-mail não encontrado"})
        }
        const isMatch = await bcrypt.compare(senha, user.senha)
        if (!isMatch) return res.status(401).json({ success: false, error: 'Senha incorreta' })
        /**
         * esse token é gerado se caso o backend encontrar o email e senha digitada
         */
        const token = jwt.sign({
            _id: user._id,
            email: user.email,
        }, process.env.JWT_KEY, {expiresIn: "10d"})
        // console.log(token)

        return res.status(200).json({
            success: true,
            token,
            user: {
                _id: user._id,
                nome: user.nome,
                email: user.email
            }
        })
    } catch (error) {
        console.error("Erro ao realizar login", error)
        return res.status(500).json({success: false, message: "Erro interno ao realizar login do usuário"})
    }
}

const verify = async (req, res) => {
    res.status(200).json({success: true, user: req.user})
}

export { login, verify }