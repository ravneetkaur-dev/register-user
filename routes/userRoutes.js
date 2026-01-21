const express= require('express');
const router= express.Router();
const {registerUser}= require("../controller/register.js")

router.post('/',registerUser);

module.exports= router;