
const Profile = require('../models/Profile');

// CREATE PROFILE
const createProfile = (req, res, next) => {
    const { name, email, bio } = req.body;
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and email are required",
            data: null
        });
    }

    Profile.create({ name, email, bio, profileImage: req.file ? `/uploads/${req.file.filename}`
         : ""})
        .then(profile => {
            res.status(201).json({
                success: true,
                message: "Profile created successfully",
                data: profile
            });
        })
        .catch(error => next(error));
};

// GET PROFILE BY ID
const getProfile = (req, res, next) => {

    const { id } = req.params;

    Profile.findById(id)
        .then(profile => {

            if (!profile) {
                return res.status(404).json({
                    success: false,
                    message: "Profile not found",
                    data: null
                });
            }

            res.status(200).json({
                success: true,
                message: "Profile fetched successfully",
                data: profile
            });
        })
        .catch(error => next(error));
};

// UPDATE PROFILE
const updateProfile = (req, res, next) => {

    const { id } = req.params;
    const { name, email, bio } = req.body;

    Profile.findByIdAndUpdate(
        id,
        {
            name,
            email,
            bio, ...(req.file && {
                profileImage: `/uploads/${req.file.filename}`})
        },
        { new: true, runValidators: true }
    )
        .then(profile => {

            if (!profile) {
                return res.status(404).json({
                    success: false,
                    message: "Profile not found",
                    data: null
                });
            }

            res.status(200).json({
                success: true,
                message: "Profile updated successfully",
                data: profile
            });
        })
        .catch(error => next(error));
};

// DELETE PROFILE
const deleteProfile = (req, res, next) => {

    const { id } = req.params;

    Profile.findByIdAndDelete(id)
        .then(profile => {

            if (!profile) {
                return res.status(404).json({
                    success: false,
                    message: "Profile not found",
                    data: null
                });
            }

            res.status(200).json({
                success: true,
                message: "Profile deleted successfully",
                data: profile
            });
        })
        .catch(error => next(error));
};

module.exports = { createProfile, getProfile, updateProfile, deleteProfile}