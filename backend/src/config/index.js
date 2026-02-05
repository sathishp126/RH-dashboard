require('dotenv').config();

module.exports = {
    port: process.env.PORT || 3000,
    rhApi: {
        baseUrl: process.env.RH_BASE_URL || 'https://app-recruitinghub.gateway.apiplatform.io',
        pkey: process.env.RH_PKEY,
        apikey: process.env.RH_APIKEY,
    },
    defaults: {
        orgId: process.env.DEFAULT_ORG_ID || '',
        jobIds: process.env.DEFAULT_JOB_IDS || '',
    },
    cache: {
        ttl: parseInt(process.env.CACHE_TTL) || 60, // seconds
    },
};
