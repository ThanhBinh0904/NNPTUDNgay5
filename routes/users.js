var express = require("express");
var router = express.Router();

let { userCreateValidator
    , userUpdateValidator
    , handleResultValidator } = require('../utils/validatorHandler')

let userModel = require("../schemas/users");

let userController = require("../controllers/users");


router.get("/", async function (req, res, next) {
    let users = await userModel
        .find({ isDeleted: false }).populate({
            path: 'role',
            select: 'name'
        })
    res.send(users);
});

router.get("/:id", async function (req, res, next) {
    try {
        let result = await userModel
            .find({ _id: req.params.id, isDeleted: false })
        if (result.length > 0) {
            res.send(result);
        }
        else {
            res.status(404).send({ message: "id not found" });
        }
    } catch (error) {
        res.status(404).send({ message: "id not found" });
    }
});

router.post("/", userCreateValidator, handleResultValidator,
    async function (req, res, next) {
        try {
            let newItem = userController.CreateAnUser(
                req.body.username,
                req.body.password, 
                req.body.email, 
                req.body.role,
                req.body.fullName, 
                req.body.avatarUrl, 
                req.body.status, 
                req.body.loginCount
            )
            await newItem.save();

            // populate cho đẹp
            let saved = await userModel
                .findById(newItem._id)
            res.send(saved);
        } catch (err) {
            res.status(400).send({ message: err.message });
        }
    });

router.put("/:id", userUpdateValidator, handleResultValidator, async function (req, res, next) {
    try {
        let id = req.params.id;
        //c1
        let updatedItem = await
            userModel.findByIdAndUpdate(id, req.body, { new: true });

        if (!updatedItem)
            return res.status(404).send({ message: "id not found" });
        //c2
        // let updatedItem = await userModel.findById(id);
        // if (updatedItem) {
        //     let keys = Object.keys(req.body);
        //     for (const key of keys) {
        //         getUser[key] = req.body[key]
        //     }
        // }
        // await updatedItem.save()
        let populated = await userModel
            .findById(updatedItem._id)
        res.send(populated);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

router.delete("/:id", async function (req, res, next) {
    try {
        let id = req.params.id;
        let updatedItem = await userModel.findByIdAndUpdate(
            id,
            { isDeleted: true },
            { new: true }
        );
        if (!updatedItem) {
            return res.status(404).send({ message: "id not found" });
        }
        res.send(updatedItem);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

router.post("/enable", async function (req, res, next) {
    try {
        const { email, username } = req.body;
        
        if (!email || !username) {
            return res.status(400).send({ message: "Email and username are required" });
        }

        let user = await userModel.findOneAndUpdate(
            { email: email, username: username, isDeleted: false },
            { status: true },
            { new: true }
        ).populate({
            path: 'role',
            select: 'name'
        });

        if (!user) {
            return res.status(404).send({ message: "User not found with provided email and username" });
        }

        res.send({ message: "User enabled successfully", user: user });
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

router.post("/disable", async function (req, res, next) {
    try {
        const { email, username } = req.body;
        
        if (!email || !username) {
            return res.status(400).send({ message: "Email and username are required" });
        }

        let user = await userModel.findOneAndUpdate(
            { email: email, username: username, isDeleted: false },
            { status: false },
            { new: true }
        ).populate({
            path: 'role',
            select: 'name'
        });

        if (!user) {
            return res.status(404).send({ message: "User not found with provided email and username" });
        }

        res.send({ message: "User disabled successfully", user: user });
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

module.exports = router;