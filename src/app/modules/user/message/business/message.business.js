const mongoose = require('mongoose');
const Message = require('../model/message.model');
const msg = require('../../../../../config/message');


// exports.chatList = async (user) => {

//     const userId = user._id;

//     const recentChats = await Message.aggregate([
//         {
//             $match: {
//                 $or: [
//                     { sender: new mongoose.Types.ObjectId(userId) },
//                     { receiver: new mongoose.Types.ObjectId(userId) }
//                 ]
//             }
//         },
//         {
//             $group: {
//                 _id: {
//                     $cond: {
//                         if: { $eq: ['$sender', new mongoose.Types.ObjectId(userId)] },
//                         then: '$receiver',
//                         else: '$sender'
//                     }
//                 },
//                 lastMessage: { $last: '$message' },
//                 lastMessageTime: { $last: '$createdAt' },
//                 unreadCountForReceiver: {
//                     $sum: {
//                         $cond: [
//                             { $and: [{ $eq: ['$receiver', new mongoose.Types.ObjectId(userId)] }, { $eq: ['$isRead', false] }] },
//                             1,
//                             0
//                         ]
//                     }
//                 },
//                 unreadCountForSender: {
//                     $sum: {
//                         $cond: [
//                             { $and: [{ $eq: ['$sender', new mongoose.Types.ObjectId(userId)] }, { $eq: ['$isRead', false] }] },
//                             1,
//                             0
//                         ]
//                     }
//                 }
//             }
//         },
//         {
//             $sort: { lastMessageTime: -1 }
//         },
//         {
//             $lookup: {
//                 from: 'users',
//                 localField: '_id',
//                 foreignField: '_id',
//                 as: 'user'
//             }
//         },
//         {
//             $unwind: '$user'
//         },
//         {
//             $project: {
//                 _id: 0,
//                 _id: '$_id', // userId
//                 firstName: '$user.firstName',
//                 lastName: '$user.lastName',
//                 lastMessage: 1,
//                 lastMessageTime: 1,
//                 unreadCount: {
//                     $cond: {
//                         if: { $eq: ['$userId', new mongoose.Types.ObjectId(userId)] },
//                         then: '$unreadCountForSender',
//                         else: '$unreadCountForReceiver'
//                     }
//                 }
//             }
//         }
//     ]);

//     return {
//         success: true,
//         data: recentChats
//     };

// }


exports.chatList = async (user) => {
    const userId = user._id;

    const recentChats = await Message.aggregate([
        {
            $match: {
                $or: [
                    { sender: new mongoose.Types.ObjectId(userId) },
                    { receiver: new mongoose.Types.ObjectId(userId) }
                ]
            }
        },
        {
            $group: {
                _id: {
                    $cond: {
                        if: { $eq: ['$sender', new mongoose.Types.ObjectId(userId)] },
                        then: '$receiver',
                        else: '$sender'
                    }
                },
                lastMessage: { $last: '$message' },
                lastMessageTime: { $last: '$createdAt' },
                unreadCountForReceiver: {
                    $sum: {
                        $cond: [
                            { $and: [{ $eq: ['$receiver', new mongoose.Types.ObjectId(userId)] }, { $eq: ['$isRead', false] }] },
                            1,
                            0
                        ]
                    }
                },
                unreadCountForSender: {
                    $sum: {
                        $cond: [
                            { $and: [{ $eq: ['$sender', new mongoose.Types.ObjectId(userId)] }, { $eq: ['$isRead', false] }] },
                            1,
                            0
                        ]
                    }
                },
                senderMessagesCount: {
                    $sum: {
                        $cond: [
                            { $eq: ['$sender', new mongoose.Types.ObjectId(userId)] },
                            1,
                            0
                        ]
                    }
                },
                receiverMessagesCount: {
                    $sum: {
                        $cond: [
                            { $eq: ['$receiver', new mongoose.Types.ObjectId(userId)] },
                            1,
                            0
                        ]
                    }
                }
            }
        },
        {
            $lookup: {
                from: 'users',
                localField: '_id',
                foreignField: '_id',
                as: 'user'
            }
        },
        {
            $unwind: '$user'
        },
        {
            $project: {
                _id: 0,
                _id: '$_id', // userId
                firstName: '$user.firstName',
                lastName: '$user.lastName',
                lastMessage: 1,
                lastMessageTime: 1,
                unreadCount: {
                    $cond: {
                        if: { $eq: ['$userId', new mongoose.Types.ObjectId(userId)] },
                        then: '$unreadCountForSender',
                        else: '$unreadCountForReceiver'
                    }
                },
                isChatActive: {
                    $cond: {
                        if: { $and: [
                            { $gt: ['$senderMessagesCount', 0] },
                            { $gt: ['$receiverMessagesCount', 0] }
                        ] },
                        then: true,
                        else: false
                    }
                }
            }
        }
    ]);

    return {
        success: true,
        data: recentChats
    };
};


exports.getMessages = async (user, query) => {

    const { id: receiverId, page, limit } = query;
    const userId = user._id;

    const pageNumber = parseInt(page) || 1;
    const limitNumber = parseInt(limit) || 10;

    const skip = (pageNumber - 1) * limitNumber;

    await Message.updateMany(
        {
            sender: receiverId,
            receiver: userId,
            isRead: false, // Only update unread messages
        },
        { isRead: true } // Set isRead to true
    );

    const messages = await Message.find({
        $or: [
            { sender: userId, receiver: receiverId },
            { sender: receiverId, receiver: userId },
        ],
    })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNumber);

    const totalMessages = await Message.countDocuments({
        $or: [
            { sender: userId, receiver: receiverId },
            { sender: receiverId, receiver: userId },
        ],
    });

    const totalPages = Math.ceil(totalMessages / limitNumber);

    return {
        success: true,
        data: messages,
        pagination: {
            totalMessages,
            totalPages,
            currentPage: page,
        },
    };

};


exports.getUnreadMessageSenders = async (user) => {
    try {
        const userId = user._id;

        // Find distinct senders who have sent unread messages
        const senders = await Message.distinct("sender", {
            receiver: userId,
            isRead: false,
        });

        return {
            success: true,
            count: senders.length,
            //senders,
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        };
    }
};


// exports.getUnreadMessageSenders = async (user) => {
//     try {
//         const userId = user._id;

//         // Find distinct senders who have sent unread messages
//         const senders = await Message.aggregate([
//             {
//                 $match: {
//                     receiver: new mongoose.Types.ObjectId(userId),
//                     isRead: false,
//                 },
//             },
//             {
//                 $group: {
//                     _id: "$sender",
//                 },
//             },
//         ]);

//         return {
//             success: true,
//             count: senders.length,
//             senders: senders.map(sender => sender._id),
//         };
//     } catch (error) {
//         return {
//             success: false,
//             message: error.message,
//         };
//     }
// };
