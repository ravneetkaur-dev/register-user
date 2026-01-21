const nodemailer= require('nodemailer');

const transporter= nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
})

const sendMail= async (to, username, password)=>{
    try{
        const mailOptions= {
            from: process.env.MAIL_USER,
            to,
            subject: "User Registration Successfull!!",
            html: `<h3>Welcome to the Registration Panel</h3>
                    <p>You have been registered as a new user</p>
                    <p><strong>Username: </strong> ${username}</p>
                    <p><strong>Password: </strong> ${password}</p>`,
        }
        await transporter.sendMail(mailOptions);
    }catch(error){
        console.error("Error while sending the mail: ", error);
    }
}

module.exports= sendMail;