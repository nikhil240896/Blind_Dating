const login_Route = require('./src/app/modules/user/Registration/routes/user.route')
module.exports=[
    {
        path:'/api/users',
        handler: login_Route,
    }
]