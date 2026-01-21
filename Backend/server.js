import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./ConnectDB/connectDB.js"
import contactRoutes from "./Routes/contact.route.js"
import authRoutes from "./Routes/Auth.route.js"

dotenv.config()


const PORT = process.env.PORT || 5000

const app = express()



app.use(cors())

app.use(express.json())


app.use("/api", contactRoutes);
app.use("/api", authRoutes);


connectDB()

app.get("/", (req, res) => {
    res.send("Hello, Nearfit !")
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})


