const express = require('express')
const path = require('path')

const rputer = express.Router()

router.use('/', express.static(path, join(__dirname, '..', 'public')))

module.exports = router