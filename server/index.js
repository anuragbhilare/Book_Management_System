const express=require("express");
const databaseConnection=require("./database");
const router = require("./routes/bookRoutes");
const cors=require("cors")

const port=process.env.port || 1000;

const app=express();

databaseConnection();

app.use(express.json())

app.use(cors())

app.get("/",(req,res)=>{
    res.send("working")
})

app.use("/book",router)

app.listen(port,()=>{
    console.log(`App is listening on port ${port}`);
    
})