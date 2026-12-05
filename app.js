import express from "express"

import userRoute from "./routes/userRoute.js";
import postRoute from "./routes/postRoute.js";
import connectDB from "./config/db.js";

const app = express()
app.use(express.json())

connectDB()

app.use("/api/product" , postRoute)
app.use("/api/user" , userRoute)


const PORT = 5000

app.listen(PORT, ()=> {
    console.log(`Сервер успешно запущен: http://localhost:${PORT}`);
    
})