const express = require('express');

const router = express.Router();

const { createProfile, getProfile, updateProfile, deleteProfile } = require('../controllers/profileController');

const multerMiddleware = require('../middleware/uploadMiddleware');

// Create profile with image upload
router.post('/create', multerMiddleware.single('profileImage'), createProfile);

// get profile by id
router.get('/:id/getProfile', getProfile)

// update profile
router.put('/:id/updateProfile', multerMiddleware.single('profileImage'),updateProfile)

// delete Profile
router.delete('/:id/deleteProfile',deleteProfile)

module.exports = router