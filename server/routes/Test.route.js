const router = require("express").Router();
const tests = require('../models/test.model');
const adminValidate = require('../middleware/adminvalidate.token');

router.post('/admin/add', adminValidate, async (req, res)=>{
    try{
        const {name, TestOf, passingCredits, questions} = req.body;
        console.log({name, TestOf, passingCredits, questions});
        const newTest = new tests({
            name,
            TestOf,
            passingCredits,
            questions
        });
        await newTest.save();
        return res.status(201).json({message : "Test created successfully!", type: 'success'});
    }catch(err){
        return res.status(500).json({message : "Internal Server Error!", type: 'error'});
    }
})

module.exports = router;