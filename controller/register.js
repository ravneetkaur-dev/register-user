const {user}= require('../model/user.js');
const sendMail = require('../utils/mailer.js');

const registerUser= async(req, res)=>{
    try{
        const {name, email, password}= req.body;
        console.log("Request body: ",req.body);

        if(!name|| !email|| !password){
            return res.status(400).json({message:"Please enter all the details!!"});
        }

        const existing= await user.findOne({email});
        if(existing){
            return res.status(400).json({message: "User already exists!!"});
        }
        const newUser= new user({
            name, email, password
        })

        await newUser.save();
        try{
            await sendMail(email, name, password);
            // console.log("Email sent successfully to: ", email);
        }catch(err){
            console.error("Error while sending the mail: ", err);
        }

        res.status(201).json({message: "User registered successfully!!"});
    }catch(err){
        console.error("Error while creating the user: ", err);
        res.status(500).json({message: "Internal server error!"});
    }
}

module.exports= {registerUser};