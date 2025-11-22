import express from "express"
import { config } from "dotenv"
import { connectDB } from "./config/db.js"
config();

const app = express();
const PORT = +process.env.PORT

import erpRouter from "./router/erp.route.js" 

app.use(express.json())
await connectDB();

app.use('/erp', erpRouter)


app.listen(PORT, ()=>console.log("Server listening on port",PORT))