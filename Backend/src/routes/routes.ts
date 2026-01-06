import {type Request, type Response, Router} from 'express';

const router = Router();

router.get("/",(req: Request, res: Response) => {
    res.send("home page of budget tracker")
})

router.patch("/edit",(req: Request,  res:Response) => {
    res.send("edit the details of the entry")
})

router.delete("/delete",(req: Request, res: Response) => {
    res.send("delte the entry")
})

router.post('/post',(req: Request, res: Response)=> {
    res.send("make a new post")
})

