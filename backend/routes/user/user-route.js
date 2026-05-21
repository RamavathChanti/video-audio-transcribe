const express = require('express');
const router = express.Router();
const { register, login, getuserByEmail, getusers } = require('../../controls/user/user-control');

router.post('/register', register);
router.post('/login', login);
router.get('/email/', getuserByEmail);
router.get('/', getusers);

module.exports = router;