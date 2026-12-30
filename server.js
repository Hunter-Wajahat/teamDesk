import cookieParser from 'cookie-parser'
import express from 'express'
import connectDatabase from './connectDB.js'
import 'dotenv/config'
import employeeRouter from './routers/employeeRoutes.js'
import authRoute from './routers/authRoutes.js'
import adminRoute from './routers/adminRoutes.js'
import cors from 'cors'
import 'dotenv/config'
import resetLeaveBalence from './modules/resetBalence.js'

const app = express()
const port = 3000

connectDatabase()
app.use(cors({
  origin: process.env.front_end,
  credentials:true
}))

app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use("/auth", authRoute)
app.use("/employee",employeeRouter)
app.use("/admin", adminRoute)

resetLeaveBalence()
app.get('/', (req, res) => {
  res.send('Home')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})