import express from 'express';
import type {Express, Request, Response} from 'express';
import cors from 'cors';
import {petRoute} from './routes/pets.route.js'

const app:Express = express();
const PORT = 8000;

app.use(cors())

app.use('/pets', petRoute)

app.listen(PORT, ():void => {
  console.log("app is listening on port: ", PORT)
})



app.use((req: Request, res: Response<{message: string}>): void => {
  res.status(404).json({ message: "No route found, try on correct route" })
})

