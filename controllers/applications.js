const express = require('express');
const router = express.Router();

const User = require('../models/user.js')

router.get('/', (req, res) => {
    // res.send('Hello applications index route!');
    try {
        res.render("applications/index.ejs")
    } catch (error){
        console.log(error)
        res.redirect("/")
    }
    
  });

module.exports = router