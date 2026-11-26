import cookieParser from 'cookie-parser'
import express from 'express'
import connectDatabase from './connectDB.js'
import 'dotenv/config'
import employeeRouter from './routers/employeeRoutes.js'
const app = express()
const port = 3000

connectDatabase()
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use("/employee",employeeRouter)

app.get('/', (req, res) => {
  res.send('Home')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})