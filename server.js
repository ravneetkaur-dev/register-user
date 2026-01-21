require("dotenv").config();
const express= require('express');
const connectDB= require('./config/db.js');
const router= require('./routes/userRoutes.js');

const app= express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/',router);

const PORT= 3400;
app.listen(PORT,()=>{
    try{
        connectDB();
        console.log("Server running on the port: ",PORT);

    }catch(error){
        console.log("Error while running the server: ",error);
    }
})