let roleModel = require('../schemas/roles');

module.exports = {
    // Create a new role
    CreateRole: function (name, description = "") {
        return new roleModel({
            name: name,
            description: description
        });
    },

    // Get all roles (not deleted)
    GetAllRoles: async function () {
        return await roleModel.find({ isDeleted: false });
    },

    // Get role by ID
    GetRoleById: async function (id) {
        return await roleModel.findOne({ _id: id, isDeleted: false });
    },

    // Update role
    UpdateRole: async function (id, updateData) {
        return await roleModel.findByIdAndUpdate(id, updateData, { new: true });
    },

    // Soft delete role
    DeleteRole: async function (id) {
        return await roleModel.findByIdAndUpdate(
            id,
            { isDeleted: true },
            { new: true }
        );
    }
}
