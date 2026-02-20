var express = require('express');
var router = express.Router();
var erpcallController = require('../controller/erpstoreSpec.controller');

router.get('/v1/erpstoreSpec/getCustomer',erpcallController.SDS_GetCustomer);
router.get('/v1/erpstoreSpec/getItemDetails/:id',erpcallController.SDS_GetItemDetails);
router.get('/v1/erpstoreSpec/getPkGroup',erpcallController.SDS_GetPkGroup);
router.get('/v1/erpstoreSpec/getbom/:id',erpcallController.SDS_getBOM);
router.get('/v1/erpstoreSpec/getSpec',erpcallController.SDS_getSpec);

module.exports = router;