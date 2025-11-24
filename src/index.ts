import express  from "express";
import userRouter from "./routes/user.route";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());
app.use('/api/users', userRouter);


app.listen(3000, ()=>{
  console.log(`App is listening on port 3000`)
})