const users = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.registerController = async (req, res) => {
    console.log("inside registerController");
    const { name, email, password } = req.body

    try {

        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(409).json("User Already Registered")
        } else {
            const encryptedPassword = await bcrypt.hash(password, 10)
            newUser = new users({ name, email, password: encryptedPassword })
            await newUser.save()
            res.status(200).json(newUser)
        }

    }
    catch (err) {
        res.status(500).json(err)
    }

}

exports.loginController = async (req, res) => {
    console.log("inside loginController");

    const { email, password } = req.body

    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            const isPswdMatch = await bcrypt.compare(password, existingUser.password)
            if (isPswdMatch) {
                const token = jwt.sign({ userId: existingUser._id }, process.env.JWTPASSWORD)

                res.status(200).json({ user: existingUser, token })
            }
            else {
                res.status(404).json("invalid email/password")
            }
        }
        else {
            res.status(404).json("invalid email/password")
        }

    }
    catch (err) {
        res.status(500).json(err)
    }



}

exports.updateUserController = async (req, res) => {
    console.log("inside updateUserController");
    const { profilePic } = req.body
    const userId = req.userId
    try {
        const existingUser = await users.findById({ _id: userId })
        existingUser.profile = profilePic
        await existingUser.save()
        res.status(200).json(existingUser)


    }
    catch (err) {
        res.status(500).json(err)
    }

}
exports.getAlluserController=async(req,res)=>{
    console.log("inside getAlluserController");
    try{

        const userList=await users.find({role:"User"})
        res.status(200).json(userList)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}