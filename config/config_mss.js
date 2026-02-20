
const sqlConfig = {
  user: 'axsupperapp',
  password: 'Pa$$999',
  database: 'AX50SP1_PPPI',
  server: '192.168.1.2',
  port: 1433,
  connectionTimeout: 70000,
  requestTimeout: 70000,
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 60000
  },
  options: {
    encrypt: false, // for azure
    trustServerCertificate: false // change to true for local dev / self-signed certs
  }
}
module.exports = sqlConfig;
