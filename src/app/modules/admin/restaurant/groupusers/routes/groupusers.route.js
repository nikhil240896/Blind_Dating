let express = require('express');
let router = express.Router();

const { groupUsers } = require("../business/groupusers.business");

router.get("/groupUsers", wrapAsync(groupUsers));

module.exports = router;