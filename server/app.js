const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/Auth.route');
const syllabusRoutes = require('./routes/syllabus.route');
const modulesRoutes = require('./routes/Modules.route');
const testRoutes = require('./routes/Test.route');
const leaderboardRoutes = require('./routes/leaderboard.route');
const libraryRoutes = require('./routes/Library.route');
const studentsRoutes = require('./routes/Students.route');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.use('/auth', authRoutes);
app.use('/admin/syllabus', syllabusRoutes);
app.use('/admin/syllabus/modules', modulesRoutes);
app.use('/test', testRoutes);
app.use('/data', leaderboardRoutes);
app.use('/library', libraryRoutes);
app.use('/students', studentsRoutes);

module.exports = app;
