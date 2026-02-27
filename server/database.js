const mongoose=require("mongoose");




async function databaseConnection() {
    await mongoose.connect('mongodb+srv://anuragbhilare8_db_user:y5Q285ExaHS3EDJ5@cluster0.prohe0x.mongodb.net/?appName=Cluster0'
)

    .then(()=>{
        console.log("Database connect sucessfuly");
        
    }).catch((err)=>{
        console.log(err);
        
    })
}




module.exports=databaseConnection;