const useWindowsAuth = process.env.DB_USE_WINDOWS_AUTH === 'true';
const sql = useWindowsAuth ? require('mssql/msnodesqlv8') : require('mssql');

let poolPromise;

function getSqlConfig() {
    if (useWindowsAuth) {
        return {
            database: process.env.DB_NAME || 'TechnologyPIXEL',
            server: process.env.DB_SERVER || 'ASHLEY_HAIR\\SQLEXPRESS',
            driver: 'msnodesqlv8',
            options: {
                trustedConnection: true,
                trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE !== 'false'
            }
        };
    }

    return {
        user: process.env.DB_USER || '',
        password: process.env.DB_PASSWORD || '',
        server: process.env.DB_SERVER || 'ASHLEY_HAIR\\SQLEXPRESS',
        database: process.env.DB_NAME || 'TechnologyPIXEL',
        options: {
            encrypt: process.env.DB_ENCRYPT === 'true',
            trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE !== 'false'
        }
    };
}

function getPool() {
    if (!poolPromise) {
        poolPromise = new sql.ConnectionPool(getSqlConfig())
            .connect()
            .then(pool => pool)
            .catch(error => {
                poolPromise = null;
                throw error;
            });
    }

    return poolPromise;
}

async function query(statement, bind = {}) {
    const pool = await getPool();
    const request = pool.request();

    Object.entries(bind).forEach(([key, value]) => {
        request.input(key, value);
    });

    const result = await request.query(statement);
    return result.recordset;
}

module.exports = {
    sql,
    getPool,
    query
};
