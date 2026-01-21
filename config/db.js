const mongoose= require('mongoose');

const connectDB= async()=>{
    try{
        await mongoose.connect(process.env.DB_STRING);
        console.log("MongoDB Connected!!");
    }catch(error){
        console.log("Error while connecting to the DB", error);
    }
}

module.exports= connectDB;