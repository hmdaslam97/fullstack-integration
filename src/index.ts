import express, {Request, Response} from 'express'
import cors from 'cors'

const app = express();

app.use(express.json());
app.use(cors({
         origin: ["http://localhost:8000"]
        }));

app.get("/", (req:Request, res: Response)=> {
  res.send('hello world');
});

app.listen(8000, ()=>{
  console.log("listening to port 8000");
});
/*
git remote add origin https://github.com/hmdaslam97/fullstack-integration.git

npm i -D typescript ts-node nodemon
X npm i -g typescript
tsc --init

npm i express cors
npm i -D @types/express @types/cors
 */


