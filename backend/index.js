import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import 'dotenv/config'
// require("dotenv").config()
import register from "./routes/register.js"
import login from './routes/login.js'
import stripe from "./routes/stripe.js"
import Products from "./routes/products.js"
import users from "./routes/users.js"
import orders from "./routes/orders.js"
const app = express()
const port = process.env.PORT || 3000
const url = process.env.DB_Connection
//  Allow requests from your frontend origin
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true, // if using cookies or authentication tokens
}));
// app.use(express.json()) 
// Only skip JSON parsing for Stripe webhook
app.use((req, res, next) => {
  if (req.originalUrl === "/api/stripe/webhook") {
    next(); // let express.raw handle it
  } else {
    express.json({ limit: "10mb" })(req, res, next);
  }
}); 
//app.use(cors())
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/images", express.static("images")) 
app.use("/api/register", register)
app.use("/api/login", login)
app.use("/api/stripe", stripe)
app.use("/api/products", Products) 
app.use("/api/users", users)
app.use("/api/orders", orders)

mongoose.connect(url)
.then(() => console.log("MongoDB Connection Successful!"))
.catch((err) => console.log("MongoDB Connection Failed.", err.message))

app.get('/', (req, res) => { 
  res.send('Welcome to our shop API')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

