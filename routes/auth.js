const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/register", (req,res)=>{

    const {username, password} = req.body;
    db.query(
        "INSERT INTO users(username, password) VALUES (?,?)",
        [username, password],
        (err,result) =>{
            if (err) return res.json(err);
            res.json({message:"User registered succesfully"});

        }
    );
});

router.post("/login", (req,res)=>{
    const{username, password} = req.body;
    db.query(
        "SELECT * FROM users WHERE username=? AND password=?",
        [username, password],
        (err, result)=> {
            if(err) return res.json(err);
            if(result.length>0){
                res.json({message:"Login successfull"});
            }
            else{
                res.json({message:"Invalid credentials"});
            }
        }
    );
});


router.post("/logout", (req, res) =>{
    res.json({message:"Logged out successfully"});
});

module.exports = router;