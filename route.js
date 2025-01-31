const login_Route = require('./src/app/modules/user/Registration/routes/user.route');
const personalInformation_Route = require('./src/app/modules/user/Information/PersonalInformation/routes/personal.information.routes');
const InterestHobbies_Route = require('./src/app/modules/user/Information/Interest&Hobbies/routes/interest.route');
module.exports=[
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
    }
];