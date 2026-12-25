const router = require("express").Router();
const tests = require('../models/test.model');
const adminValidate = require('../middleware/adminvalidate.token');
const studentValidate = require('../middleware/validate.token');

router.post('/admin/add', adminValidate, async (req, res)=>{
    try{
        const {name, TestOf, passingCredits, questions} = req.body;
        console.log({name, TestOf, passingCredits, questions});
        questions = questions.map(q => ({
            questionText: q.question,
            options: q.options.filter(opt => opt.trim() !== ''),
        }));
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
});

router.get('/students/complete-module', studentValidate, async (req, res)=>{
    try{
        const data = req.query.moduleId;
        console.log('Module ID:', data);
        const test = await tests.findOne({TestOf: data});
        console.log('Test found:', test);
        if (!test) {
            return res.status(404).json({message : "Test not found!", type: 'error'});
        }
        return res.status(200).json({message : "Test found!", type: 'success', test});
    }catch(err){
        return res.status(500).json({message : "Internal Server Error!", type: 'error'});
    }
});

module.exports = router;