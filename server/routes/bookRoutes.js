const express=require("express");
const { handleBookController, handleBookListController, handleBookDeleteController, habndleBookUpdateController } = require("../controller/bookController");


const router=express.Router();

router.get("/",(req,res)=>{
    res.send("Router is working")
})
//adding books
router.post("/addbooks",handleBookController)

// book list
router.get("/viewlist",handleBookListController)

//update book
router.put("/update",habndleBookUpdateController)


//delete book
router.delete("/deletebook",handleBookDeleteController)

module.exports=router;