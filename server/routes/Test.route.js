const router = require("express").Router();
const tests = require('../models/test.model');
const adminValidate = require('../middleware/adminvalidate.token');
const studentValidate = require('../middleware/validate.token');
const syllabus = require('../models/syllabus.model');
const students = require('../models/student.model');

router.post('/admin/add', adminValidate, async (req, res)=>{
    try{
        const {name, TestOf, passingCredits, questions} = req.body;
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
        const test = await tests.findOne({TestOf: data});
        if (!test) {
            return res.status(404).json({message : "Test not found!", type: 'error'});
        }
        return res.status(200).json({message : "Test found!", type: 'success', test});
    }catch(err){
        return res.status(500).json({message : "Internal Server Error!", type: 'error'});
    }
});

router.post('/students/submit-test', studentValidate, async (req, res)=>{
    try{
        const data = req.body;
        console.log(data);
        const testOf = await syllabus.findOne({_id: data.TestOf});
        if (!testOf) {
            return res.status(404).json({message : "Module not found!", type: 'error'});
        }
        const student = await students.findOne({_id: data.userId});
        if (!student) {
            return res.status(404).json({message : "Please login to submit the test!", type: 'error'});
        }
        student.completedModuleIds
.push(data.TestOf);
student.credits += data.marks + testOf?.credits || 0;
        await student.save();
        const test = await tests.findOne({_id: data.testId});
        if (!test) {
            return res.status(404).json({message : "Test not found!", type: 'error'});
        }
        if (!data) {
            return res.status(404).json({message : "Test not found!", type: 'error'});
        }
        return res.status(200).json({message : "Mark as completed!", type: 'success'});
    }catch(err){
        console.error(err);
        return res.status(500).json({message : "Internal Server Error!", type: 'error'});
    }
});

module.exports = router;