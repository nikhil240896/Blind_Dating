let express = require('express');
let router = express.Router();
const {wrapAsync}= require("../../../../../helpers/router.helper");

const { groupUsers } = require("../business/groupusers.business");

router.get("/groupUsers", wrapAsync(groupUsers));

module.exports = router;