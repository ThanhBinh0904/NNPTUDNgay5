let userModel = require('../schemas/users');
let roleModel = require('../schemas/roles');

module.exports = {
    CreateAnUser: function (username, password,
        email, role, fullname, avatar, status, logincount) {
        return new userModel(
            {
                username: username,
                password: password,
                email: email,
                fullName: fullname,
                avatarUrl: avatar,
                status: status,
                role: role,
                loginCount: logincount
            }
        )
    },

    // Get all users (not deleted)
    GetAllUsers: async function () {
        return await userModel.find({ isDeleted: false })
            .populate({
                path: 'role',
                select: 'name description'
            });
    },

    // Get user by ID
    GetUserById: async function (id) {
        return await userModel.findOne({ _id: id, isDeleted: false })
            .populate({
                path: 'role',
                select: 'name description'
            });
    },

    // Update user
    UpdateUser: async function (id, updateData) {
        return await userModel.findByIdAndUpdate(id, updateData, { new: true })
            .populate({
                path: 'role',
                select: 'name description'
            });
    },

    // Soft delete user
    DeleteUser: async function (id) {
        return await userModel.findByIdAndUpdate(
            id,
            { isDeleted: true },
            { new: true }
        );
    },

    // Enable user (set status to true)
    EnableUser: async function (email, username) {
        return await userModel.findOneAndUpdate(
            { email: email, username: username, isDeleted: false },
            { status: true },
            { new: true }
        ).populate({
            path: 'role',
            select: 'name description'
        });
    },

    // Disable user (set status to false)
    DisableUser: async function (email, username) {
        return await userModel.findOneAndUpdate(
            { email: email, username: username, isDeleted: false },
            { status: false },
            { new: true }
        ).populate({
            path: 'role',
            select: 'name description'
        });
    }
}