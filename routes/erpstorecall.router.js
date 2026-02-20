var express = require('express');
var router = express.Router();
var erpstorecallController = require('../controller/erpstorecall.controller');

router.get('/v1/erpstorecall/getOnlineJournal',erpstorecallController.PK_GetOnlineJournal);
router.get('/v1/erpstorecall/getIventItemline',erpstorecallController.Pk_GetIventItemline);
router.get('/v1/erpstorecall/getOrderHead',erpstorecallController.Pk_GetOrderHead);
router.get('/v1/erpstorecall/getOrderLine',erpstorecallController.Pk_GetOrderLine);
router.get('/v1/erpstorecall/updateStatusErp/:saleId',erpstorecallController.Pk_updateJournalerp); //updeate rep status

module.exports = router;