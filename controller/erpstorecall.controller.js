const sql = require('mssql')
const axios = require('axios');
const configmss = require("../config/config_mss");

const PK_GetOnlineJournal = async (req, res) => {
    try {
    sql.on('error', err => {
        console.log("fieled  connect data basee now" + err)
    })

    await sql.connect(configmss).then(pool => {

        return pool.request()
            .execute('PK_GetOnlineJournal')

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

const Pk_GetOrderHead = async (req, res) => {
    try {

        sql.on('error', err => {
            console.log("fieled  connect data basee now" + err)
        })

        await sql.connect(configmss).then(pool => {
            return pool.request()
                .execute('Pk_GetOrderHead')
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

const Pk_GetOrderLine = async (req, res) => {
    try {

        sql.on('error', err => {
            console.log("fieled  connect data basee now" + err)
        })

        await sql.connect(configmss).then(pool => {
            return pool.request()
                .execute('Pk_GetOrderLine')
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
//
const Pk_updateJournalerp = async (req, res) => {
    const { saleId } = req.params
    sql.on('error', err => {
        console.log("fieled  connect data basee now" + err)
    })

    await sql.connect(configmss).then(pool => {
        return pool.request()
            .input('SalesOnlineId', sql.NVarChar(50), saleId)
            .execute('Pk_UpdateStatus')
    }).then(result => {
        if (result) {
            res.json({ success: true, statuscomplete: true, messages: "update complete" })
        }
        else {
            res.json({ success: true, statuscomplete: false, messages: "update faile" })
        }

    }).catch(err => {
        console.log(err);
    })

}



//get invent 

const Pk_GetIventItemline = (req, res) => {

    sql.on('error', err => {
        console.log("fieled  connect data basee now" + err)
    })

    sql.connect(configmss).then(pool => {
        return pool.request()
            .execute('Pk_getAllItemListing')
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


module.exports = { PK_GetOnlineJournal, Pk_GetOrderHead, Pk_GetOrderLine, Pk_GetIventItemline, Pk_updateJournalerp };