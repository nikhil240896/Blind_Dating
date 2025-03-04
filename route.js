const login_Route = require('./src/app/modules/user/Registration/routes/user.route');
const personalInformation_Route = require('./src/app/modules/user/Information/PersonalInformation/routes/personal.information.routes');
const InterestHobbies_Route = require('./src/app/modules/user/Information/Social_Preferences/routes/interest.route');
const personality_Route = require('./src/app/modules/user/Information/Personalities_Lifestyle/routes/personality.route');
const hobbies_Route = require('./src/app/modules/user/Information/Hobbies/routes/hobbies.route');
const networking_Route = require('./src/app/modules/user/Information/Networking/routes/networking.route');
const blog_Route = require("./src/app/modules/user/blog/routes/user_blog_routes");
const admin_route = require("./src/app/modules/admin/restaurant/login_restaurant/route/restaurant.route");
const tableBooking_Route = require("./src/app/modules/admin/restaurant/tablebooking/routes/tablebooking.route");
const user_booking_route = require("./src/app/modules/user/restaurant_booking/routes/booking.route");
const user_rating_route = require("./src/app/modules/user/ratings/routes/user.rating.routes");
const ungrouped_user_route_for_admin = require("./src/app/modules/admin/restaurant/ungroupedusers/routes/ungroupedusers.routes");
const get_groups_with_restaurant_for_admin = require("./src/app/modules/admin/restaurant/getAllBookings/routes/getallbookings.route");
const restaurant_notification_route = require("./src/app/modules/admin/restaurant/notification/routes/notification.routes");
const user_send_request_route = require("./src/app/modules/user/requestUser/routes/requestuser.routes");
const user_chat_route = require("./src/app/modules/user/message/routes/message.route");
const get_all_users_route = require("./src/app/modules/admin/restaurant/getAllUsers/routes/getAllUsers.routes");

module.exports = [
    {
        path:'/api/users',
        handler: login_Route,
    },
    {
        path:'/api/personal-information',
        handler: personalInformation_Route,
    },
    {
        path:'/api/Interest-hobbies',
        handler:InterestHobbies_Route,
    },
    {
        path:'/api/personality',
        handler:personality_Route,
    },
    {
        path:'/api/Hobbies',
        handler:hobbies_Route,
    },
    {
        path:'/api/networking',
        handler:networking_Route,
    },
    {
        path:'/api/blog',
        handler:blog_Route,
    },
    {
        path:'/api/admin/restaurant_login',
        handler: admin_route,
    },
    {
        path:'/api/admin/tableBooking',
        handler: tableBooking_Route,
    },
    {
        path: '/api/user/booking',
        handler: user_booking_route,
    }, 
    {
        path: '/api/user/rating',   
        handler: user_rating_route,
    },
    {
        path:'/api/admin/ungroupedUsers',
        handler: ungrouped_user_route_for_admin,
    },
    {
        path:'/api/admin/getGroupsData',
        handler: get_groups_with_restaurant_for_admin, // get Accept, Reject and Pending Restaurant Bookings For Admin
    },
    {
        path:'/api/restaurantNotification',
        handler: restaurant_notification_route, // get Accept, Reject and Pending Restaurant Bookings For Admin
    },
    {
        path:'/api/user/request',
        handler: user_send_request_route, 
    },
    {
        path:'/api/user/chat',
        handler: user_chat_route, 
    },
    {
        path:'/api/admin/users',
        handler: get_all_users_route, 
    },
];