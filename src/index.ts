import express, { type Application, type Request, type Response } from "express"
import  cors from "cors"
import dotenv from "dotenv";

const app:Application = express()

app.use (express.json());
app.use(cors());
dotenv.config();


app.get('/', (req, res) => {
  res.send('Hello World!')
})
  export default app;