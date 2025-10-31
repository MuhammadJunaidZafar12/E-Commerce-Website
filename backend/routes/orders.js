// This code defines an API route that only admins can access to get user registration statistics.
// It counts how many users signed up in each month starting from the previous month onward.

import Order from '../models/order.js';
import { auth, isAdmin, isUser } from '../middleware/auth.js';
import moment from 'moment';
import express from 'express';

const router = express.Router();

// GET ORDERS

router.get('/', isAdmin, async (req, res) => {
    const query = req.query.new
    console.log("Query param value:", query)
    try {
        const orders = query
            ? await Order.find().sort({ _id: -1 }).limit(4)
            : await Order.find().sort({ _id: -1 })

        res.status(200).send(orders)
    } catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }
})

// UPDATE ORDER
router.put("/:id", isAdmin, async (req, res) => {
    try {
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            {
                $set: req.body,
            },
            { new: true },
        );
        res.status(200).send(updatedOrder)
    } catch (error) {
        res.status(400).send(error);
    }
});

// GET AN ORDER  
router.get("/findOne/:id", auth, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        console.log("order 2->", order);
        if (req.user._id !== order.userId || !req.user.isAdmin)
            return res.status(403).send("Access Denied, Not Authorized")
        return res.status(200).send(order)
    } catch (error) {
        res.status(500).send(error)
    }
})

// GET ORDERS STATS
router.get('/stats', isAdmin, async (req, res) => {
    const priviousMonth = moment()
        .month(moment().month() - 1)
        .set('date', 1)
        .toDate()
    // .format('YYYY-MM-DD HH:mm:ss')
    // res.send(priviousMonth)

    try {
        const orders = await Order.aggregate([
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

        res.status(200).send(orders);
    } catch (err) {
        console.log(err)
        res.status(500).send(err.message);
    }
});


// GET INCOME STATS
router.get('/income/stats', isAdmin, async (req, res) => {
    const priviousMonth = moment()
        .month(moment().month() - 1)
        .set('date', 1)
        .toDate()
    // .format('YYYY-MM-DD HH:mm:ss')
    // res.send(priviousMonth) 

    try {
        const income = await Order.aggregate([
            {
                // Filters documents (users) where the createdAt field is greater than or equal to previousMonth
                $match: { createdAt: { $gte: new Date(priviousMonth) } }
            },
            {
                //extract the month from the createdAt
                $project: {
                    month: { $month: "$createdAt" }, // get month number
                    sales: "$total", // total field from order model
                },
            },
            {
                // and id it as month and count the total users in that month
                $group: {
                    _id: "$month",
                    total: { $sum: "$sales" } // sum of total sales in that month
                },
            },
        ]);

        res.status(200).send(income);
    } catch (err) {
        console.log(err)
        res.status(500).send(err.message);
    }
});

// GET 1 week sales
router.get('/week-sales', async (req, res) => {
    const last7Days = moment()
        .day(moment().day() - 7)
        .toDate()
    // .format('YYYY-MM-DD HH:mm:ss')
    // res.send(priviousMonth)

    try {
        const income = await Order.aggregate([
            {
                // Filters documents (users) where the createdAt field is greater than or equal to previous7days
                $match: { createdAt: { $gte: new Date(last7Days) } }
            },
            {
                //extract the month from the createdAt
                $project: {
                    day: { $dayOfWeek: "$createdAt" }, // get month number
                    sales: "$total", // total field from order model
                },
            },
            {
                // and id it as month and count the total users in that month
                $group: {
                    _id: "$day",
                    total: { $sum: "$sales" } // sum of total sales in that month
                },
            },
        ]);

        res.status(200).send(income);
    } catch (err) {
        console.log(err)
        res.status(500).send(err.message);
    }
});


export default router;
