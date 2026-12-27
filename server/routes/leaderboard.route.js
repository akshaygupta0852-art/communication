const router = require('express').Router()
const students = require('../models/student.model')

router.get('/leaderboard', async (req, res) => {
  try {
    const leaderboardData = await students.find({}, {_id: 0, username: 1, credits: 1 }).sort({ credits: -1 }).limit(10)
    console.log('Leaderboard data fetched successfully:', leaderboardData);
    res.status(200).json({leaderboard: leaderboardData, type: 'success' , message: 'Leaderboard fetched successfully.'})
    } catch (error) {
    res.status(500).json({ error: error.message })
  }
})
module.exports = router