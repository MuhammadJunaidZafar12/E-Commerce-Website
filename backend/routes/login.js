import bcrypt from "bcrypt"
import Joi from "joi"
import express from "express"
import genAuthToken from "../utils/genAuthToken.js"
import User from "../models/user.js"

const router = express.Router()

router.post("/", async (req, res) => {
    const schema = Joi.object({
        email: Joi.string().min(3).max(200).required().email(),
        password: Joi.string().min(6).max(100).required(),
    })
    const { error } = schema.validate(req.body)

    if (error) {
        return res.status(400).send(error.details[0].message)
    }

    let user = await User.findOne({ email: req.body.email });
    if (!user) {
        return res.status(400).send("Invalid email")
    }

    const isValid = await bcrypt.compare(req.body.password, user.password)
    if (!isValid) {
        return res.status(400).send("Invalid password")
    }

    const token = genAuthToken(user);
    res.send(token)

})

export default router;