var express = require('express');
var router = express.Router();
let userModel = require('../schemas/users');

router.get('/', async function(req, res, next) {
    try {
        let users = await userModel.find({ isDeleted: false })
            .populate('role', 'name description'); // Populate role details
        res.status(200).send(users);
    } catch (error) {
        res.status(500).send({ success: false, message: error.message });
    }
});

router.get('/:id', async function(req, res, next) {
    try {
        let user = await userModel.findOne({ _id: req.params.id, isDeleted: false })
            .populate('role', 'name description');
        if (!user) return res.status(404).send({ success: false, message: "User not found" });
        res.status(200).send(user);
    } catch (error) {
        res.status(404).send({ success: false, message: error.message });
    }
});


router.post('/', async function(req, res, next) {
    try {
        let newUser = new userModel({
            username: req.body.username,
            password: req.body.password,
            email: req.body.email,
            fullName: req.body.fullName,
            avatarUrl: req.body.avatarUrl,
            role: req.body.role,
            status: req.body.status
        });
        await newUser.save();
        res.status(201).send(newUser);
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
});


router.put('/:id', async function(req, res, next) {
    try {
        let user = await userModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!user) return res.status(404).send({ success: false, message: "User not found" });
        res.status(200).send(user);
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
});

router.delete('/:id', async function(req, res, next) {
    try {
        let user = await userModel.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
        if (!user) return res.status(404).send({ success: false, message: "User not found" });
        res.status(200).send({ success: true, message: "User deleted successfully", data: user });
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
});

router.post('/enable', async function(req, res, next) {
    try {
        const { email, username } = req.body;
        let user = await userModel.findOneAndUpdate(
            { email: email, username: username, isDeleted: false },
            { status: true },
            { new: true }
        );
        
        if (!user) return res.status(404).send({ success: false, message: "User not found or credentials incorrect" });
        
        res.status(200).send({ success: true, message: "User enabled", data: user });
    } catch (error) {
        res.status(500).send({ success: false, message: error.message });
    }
});

router.post('/disable', async function(req, res, next) {
    try {
        const { email, username } = req.body;
        let user = await userModel.findOneAndUpdate(
            { email: email, username: username, isDeleted: false },
            { status: false },
            { new: true }
        );
        
        if (!user) return res.status(404).send({ success: false, message: "User not found or credentials incorrect" });
        
        res.status(200).send({ success: true, message: "User disabled", data: user });
    } catch (error) {
        res.status(500).send({ success: false, message: error.message });
    }
});

module.exports = router;
