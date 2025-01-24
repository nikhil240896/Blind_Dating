const login_Route = require('./src/app/modules/user/Registration/routes/user.route');
const personalInformation_Route = require('./src/app/modules/user/Information/PersonalInformation/routes/personal.information.routes');
module.exports=[
    {
        path:'/api/users',
        handler: login_Route,
    },
    {
        path:'/api/personal-information',
        handler: personalInformation_Route,
    }
];