let express = require('express');
let router = express.Router();
const {wrapAsync}= require("../../../../../helpers/router.helper");

const { groupUsers } = require("../../business/restaurantAssignment.business");

router.get("/groupUsers", wrapAsync(groupUsers));

module.exports = router;