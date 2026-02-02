import User from "../models/User.js";
import bcrypt from 'bcrypt'
const cadastrarUsuario = async (req, res) => {
    console.log("Achou a função cadastrarUsuario()")
    try {
        const { nome, email, senha } = req.body
        console.log(req.body)

        const user = await User.findOne({ email })
        if(user){
            return res.status(400).json({success: false, error: "E-mail já cadastrado!"})
        }
        const hashPassword = await bcrypt.hash(senha, 10)
        const newUser = new User({
            nome: nome,
            email: email,
            senha: hashPassword
        })
        await newUser.save()
        return res.status(201).json({success: true, message: "Usuário cadastrado com sucesso!"})
    } catch (error) {
        console.log("Erro ao cadastrar usuário", error)
        return res.status(500).json({ success: false, error: "erro ao cadastrar usuário" })
    }
}

export {
    cadastrarUsuario
}