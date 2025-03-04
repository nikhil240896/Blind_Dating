const RequestedUser = require("../models/requestuser.model");

const sendOrUpdateRequest = async (user, body) => {
    const { userRequestedTo, status } = body;
    const userId = user._id;

    if (!userRequestedTo) {
        return { message: "Requested user id is required" };
    }

    if (userId.toString() === userRequestedTo.toString()) {
        return { message: "You cannot request yourself." };
    }

    // Find an existing document for the users
    const existingRequest = await RequestedUser.findOne({
        $or: [
            { user: userId, userRequestedTo },
            { user: userRequestedTo, userRequestedTo: userId },
        ],
    });

    if (existingRequest) {
        if (!status) {
            return { message: "Request already exists between these users. You cannot send a new one." };
        }

        // If the document exists, update the status
        if (existingRequest.user.toString() === userId.toString()) {
            return { message: "You cannot modify this request." };
        }

        existingRequest.status = status;
        await existingRequest.save({ validateBeforeSave: false });

        if (existingRequest.status === "Accept") {
            return {
                success: true,
                message: "Status updated successfully.",
            }
        }

    } else {
        // If the document does not exist, create a new one
        const newRequest = new RequestedUser({ user, userRequestedTo });
        await newRequest.save();

        return {
            success: true,
            message: "Request sent successfully.",
        }

    }

}

const sentRequestTo = async (user) => {

    const userId = user._id;

    const requestedTo = await RequestedUser.find({ user: userId, status: "Requested" })
        .sort({ createdAt: -1 })
        .populate({
            path: "userRequestedTo",
            select: "firstName lastName email phone",
        });

    return {
        success: true,
        message: "Data fetched successfully.",
        data: requestedTo,
    };

}

const unsendRequest = async (user, params) => {

    const userId = req.user._id;
    const { id: userRequestedTo } = req.params;

    const unsend = await RequestedUser.findOneAndDelete({
        user: userId,
        userRequestedTo,
    });

    if (!unsend) return { message: "Request not found." };

    return {
        success: true,
        message: "You have successfully retracked your request.",
    };

}

const gotRequestFrom = async (user) => {

    const userId = user._id;

    const requestedBy = await RequestedUser.find({
        userRequestedTo: userId,
        status: "Requested",
    })
        .sort({ createdAt: -1 })
        .populate({
            path: "user",
            select: "firstName lastName email phone",
        });

    return {
        success: true,
        message: "Data fetched successfully.",
        data: requestedBy,
    };

}

const checkStatusForChatting = async (user, params) => {

    const userId = user._id;
    const otherUser = params.id;

    const data = await RequestedUser.findOne({
        $or: [
            { user: userId, userRequestedTo: otherUser },
            { user: otherUser, userRequestedTo: userId },
        ],
    });

    if (!data) return { message: "No request Found" };

    if (data.status !== "Accept") {
        if (userId.toString() === data.userRequestedTo.toString())
            return { message: "You have not accepted the request." };

        if (user.toString() === data.user.toString())
            return { message: "Your request has not been accepted." };
    }

    return {
        success: true,
        message: "You are eligible to chat with this user.",
    };

}

module.exports = {
    sendOrUpdateRequest,
    sentRequestTo,
    unsendRequest,
    gotRequestFrom,
    checkStatusForChatting
}