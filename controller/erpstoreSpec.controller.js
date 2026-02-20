const sql = require('mssql')
const axios = require('axios');
const configmss = require("../config/config_mss");

const SDS_GetCustomer = async (req, res) => {
    try {
        sql.on('error', err => {
            console.log("fieled  connect data basee now" + err)
        })

        await sql.connect(configmss).then(pool => {

            return pool.request()
                .execute('SDS_GetCustomer')
        }).then(result => {
            if (result.recordsets[0].length > 0) {
                res.json({ success: true, listall: result.recordsets[0] })
            }
            else {
                // UpLoadJournal(result.recordsets[0]);

                res.json({ success: false, listall: result.recordsets[0] })
            }

        }).catch(err => {
            console.log(err);
        })
    }
    catch (error) {
        console.log(error)
    }


}

const SDS_GetPkGroup = async (req, res) => {
    try {

        sql.on('error', err => {
            console.log("fieled  connect data basee now" + err)
        })

        await sql.connect(configmss).then(pool => {
            return pool.request()
                .execute('SDS_GetPkGroup ')
        }).then(result => {
            if (result.recordsets[0].length > 0) {
                res.json({ success: true, listall: result.recordsets[0] })
            }
            else {
                res.json({ success: false, listall: result.recordsets[0] })
            }

        }).catch(err => {
            console.log(err);
        })

    }
    catch (error) {
        console.log(error)
    }

}

const SDS_GetItemDetails = async (req, res) => {
    const { id } = req.params
    try {

        sql.on('error', err => {
            console.log("fieled  connect data basee now" + err)
        })

        await sql.connect(configmss).then(pool => {
            return pool.request()
                .input('ColabGroupID', sql.NVarChar(10), id)
                .execute('SDS_GetItemDetails')
        }).then(result => {
            if (result.recordsets[0].length > 0) {
                res.json({ success: true, listall: result.recordsets[0] })
            }
            else {
                res.json({ success: false, listall: result.recordsets[0] })
            }

        }).catch(err => {
            console.log(err);
        })
    }
    catch (error) {
        console.log(error)
    }
}


const SDS_getBOM = async (req, res) => {
    const { id } = req.params
    try {

        sql.on('error', err => {
            console.log("fieled  connect data basee now" + err)
        })

        await sql.connect(configmss).then(pool => {
            return pool.request()
                .input('ItemId', sql.NVarChar(100), id)
                .execute('SDS_GetBOM')
        }).then(result => {
            if (result.recordsets[0].length > 0) {
                res.json({ success: true, listall: result.recordsets[0] })
            }
            else {
                res.json({ success: false, listall: result.recordsets[0] })
            }

        }).catch(err => {
            console.log(err);
        })

    }
    catch (error) {
        console.log(error)
    }

}

const SDS_getSpec = async (req, res) => {
    // const { id } = req.params
    try {

        sql.on('error', err => {
            console.log("fieled  connect data basee now" + err)
        })

        await sql.connect(configmss).then(pool => {
            return pool.request()
                // .input('ItemId', sql.NVarChar(100), id)
                .execute('SDS_GetSpec')
        }).then(result => {
            if (result.recordsets[0].length > 0) {
                res.json({ success: true, listall: result.recordsets[0] })
            }
            else {
                res.json({ success: false, listall: result.recordsets[0] })
            }

        }).catch(err => {
            console.log(err);
        })

    }
    catch (error) {
        console.log(error)
    }

}



module.exports = { SDS_GetCustomer, SDS_GetPkGroup, SDS_GetItemDetails, SDS_getBOM,SDS_getSpec };