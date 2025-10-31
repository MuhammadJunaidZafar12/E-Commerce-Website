// This code defines an API route that only admins can access to get user registration statistics.
// It counts how many users signed up in each month starting from the previous month onward.

import User from '../models/user.js';
import { auth, isAdmin, isUser } from '../middleware/auth.js';
import moment from 'moment';
import express from 'express';

const router = express.Router();

// GET all users

router.get('/', isAdmin, async (req, res) => {

    try {
        const users = await User.find().sort({ _id: -1 });
        // console.log(users);
        res.status(200).send(users);
    } catch (error) { 
        res.status(500).send(error.message);
    }
})

//DELETE user
router.delete("/:id", isAdmin, async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        res.status(200).send(deletedUser);
    } catch (err) {
        res.status(500).send(err.message);
    }
})

// GET USER
router.get("/find/:id", isUser, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.status(200).send({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
        });
    } catch (error) {
        res.status(500).send(error.message)
    }
})

// UPDATE USER
router.put("/:id", isUser, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!(user.email === req.body.email)) {
            const emailInUse = await User.findOne({ email: req.body.email });
            if (emailInUse) return res.status(400).send("Email already in use");
        }
        if (req.body.password && user) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(req.body.password, salt);
            user.password = hashedPassword;
        }
        const updatedUser = await User.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            email: req.body.email,
            isAdmin: req.body.isAdmin,
            password: req.body.password,
        },
            { new: true },
        )
        res.status(200).send({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            isAdmin: updatedUser.isAdmin
        })

    } catch (error) {
        res.status(500).send(error.message)
    }
})

// GET USERS STATS
router.get('/stats', isAdmin, async (req, res) => {
    const priviousMonth = moment()
        .month(moment().month() - 1)
        .set('date', 1)
        .toDate()
    // .format('YYYY-MM-DD HH:mm:ss')
    // res.send(priviousMonth)

    try {
        const users = await User.aggregate([
            {
                // Filters documents (users) where the createdAt field is greater than or equal to previousMonth
                $match: { createdAt: { $gte: new Date(priviousMonth) } }
            },
            {
                //extract the month from the createdAt
                $project: {
                    month: { $month: "$createdAt" }
                },
            },
            {
                // and id it as month and count the total users in that month
                $group: {
                    _id: "$month",
                    total: { $sum: 1 }
                },
            },
        ]);

        res.status(200).send(users);
    } catch (err) {
        console.log(err)
        res.status(500).send(err.message);
    }
});

export default router;
