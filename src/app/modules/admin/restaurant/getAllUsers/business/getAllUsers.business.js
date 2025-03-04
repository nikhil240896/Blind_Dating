const { msg } = require("../../../../../../config/message");
const { User } = require("../../../../user/Registration/models/user.model");

const getAllUsers = async (query) => {
    let { page = 1, limit = 10 } = query;
    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const users = await User.find({ roleId: 0, isDeleted: false })
        .select("firstName lastName userName email phone")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

    const totalUsers = await User.countDocuments({ roleId: 0, isDeleted: false });

    if (!users || users.length === 0) {
        return { message: "No data found." };
    }

    return {
        message: msg.success,
        data: users,
        pagination: {
            totalUsers,
            currentPage: page,
            totalPages: Math.ceil(totalUsers / limit),
            limit
        }
    };
};


const findUserByUsername = async (user, body) => {
    const { username } = body;

    if (!username) {
        return { message: "Username is required" };
    }

    const foundUser = await User.findOne({
        userName: { $regex: new RegExp(username, "i") },
        isDeleted: false
    }).select("firstName lastName userName email phone");

    if (!foundUser) {
        return { message: "No data found." };
    }

    return {
        message: msg.success,
        data: foundUser
    };
};

const blockUser = async (user, body) => {
    const { username } = body;

    if (!username) {
        return { message: "Username is required" };
    }

    const updatedUser = await User.findOneAndUpdate(
        { userName: { $regex: new RegExp(username, "i") } },
        { $set: { blocked: true } },
        { new: true, select: "firstName lastName userName blocked" }
    );

    if (!updatedUser) {
        return { message: msg.noDataFound };
    }

    return {
        message: msg.success,
        data: updatedUser
    };
};

module.exports = {
    getAllUsers,
    findUserByUsername,
    blockUser
};
