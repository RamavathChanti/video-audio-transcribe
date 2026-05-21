const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path');
const CONNECTDATABASE = require('./connect_db.js');

const video_link_route = require('./routes/video/video-link-route.js');
const video_file_route = require('./routes/video/video-file-route.js');
const audio_file_route = require('./routes/audio/audio-file-route.js');
const audio_link_route = require('./routes/audio/audio-link-route.js');
const video_get_route = require('./routes/video/video-get-route.js');
const audio_get_route = require('./routes/audio/audio-get-route.js');
const user_route = require('./routes/user/user-route.js');

const app = express();
CONNECTDATABASE();
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Force backend to match the frontend's target port
const port = 5050;

app.use('/api/video/file', video_file_route);
app.use('/api/video/link', video_link_route);
app.use('/api/audio/file', audio_file_route);
app.use('/api/audio/link', audio_link_route);
app.use('/api/get/video', video_get_route);
app.use('/api/get/audio', audio_get_route);
app.use('/api/user', user_route);

app.listen(port, () => {
    try {
        console.log(`Server running on the port ${port}`);
    } catch (error) {
        console.log(`Server is not running! ${error}`);
    }
});