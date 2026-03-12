var express = require('express');
var router = express.Router();
let roleModel = require('../schemas/roles');
let userModel = require('../schemas/users');

router.get('/', async function(req, res, next) {
    try {
        let roles = await roleModel.find({ isDeleted: false });
        res.status(200).send(roles);
    } catch (error) {
        res.status(500).send({ success: false, message: error.message });
    }
});

router.get('/:id', async function(req, res, next) {
    try {
        let role = await roleModel.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) return res.status(404).send({ success: false, message: "Role not found" });
        res.status(200).send(role);
    } catch (error) {
        res.status(404).send({ success: false, message: error.message });
    }
});

router.post('/', async function(req, res, next) {
    try {
        let newRole = new roleModel({
            name: req.body.name,
            description: req.body.description
        });
        await newRole.save();
        res.status(201).send(newRole);
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
});

router.put('/:id', async function(req, res, next) {
    try {
        let role = await roleModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!role) return res.status(404).send({ success: false, message: "Role not found" });
        res.status(200).send(role);
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
});

router.delete('/:id', async function(req, res, next) {
    try {
        let role = await roleModel.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
        if (!role) return res.status(404).send({ success: false, message: "Role not found" });
        res.status(200).send({ success: true, message: "Role deleted successfully", data: role });
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
});

router.get('/:id/users', async function(req, res, next) {
    try {
        let roleId = req.params.id;
        let role = await roleModel.findOne({ _id: roleId, isDeleted: false });
        if (!role) {
            return res.status(404).send({ success: false, message: "Role ID not found" });
        }

        let users = await userModel.find({ role: roleId, isDeleted: false });
        res.status(200).send(users);
    } catch (error) {
        res.status(404).send({ success: false, message: error.message });
    }
});

module.exports = router;