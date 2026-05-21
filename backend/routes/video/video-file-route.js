const express = require('express');
const router = express.Router();
const verify = require('../../middleware/verifyToken');
const { get_file_video, get_file_video_id, post_file_video } = require('../../controls/video/video-file-control');
const upload = require('../../multer/file_storage');

router.get('/', verify, get_file_video);
router.get('/:id', verify, get_file_video_id);
router.post('/', verify, upload.single('video'), post_file_video);

module.exports = router;