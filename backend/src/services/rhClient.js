const axios = require('axios');
const config = require('../config');
const cacheService = require('./cacheService');

/**
 * Recruiting Hub API Client
 * Handles all API calls with automatic header injection, caching, and error handling
 */
class RHClient {
    constructor() {
        this.baseUrl = config.rhApi.baseUrl;
        this.headers = {
            'pkey': config.rhApi.pkey,
            'apikey': config.rhApi.apikey,
        };
        this.timeout = 10000; // 10 seconds
    }

    /**
     * Make GET request to RH API
     */
    async get(endpoint, params = {}, useCache = true) {
        const cacheKey = cacheService.generateKey(endpoint, params);

        // Check cache first
        if (useCache) {
            const cached = cacheService.get(cacheKey);
            if (cached) {
                console.log(`[Cache HIT] ${cacheKey}`);
                return cached;
            }
        }

        try {
            console.log(`[API Call] ${endpoint}`, params);

            const response = await axios.get(`${this.baseUrl}${endpoint}`, {
                params,
                headers: this.headers,
                timeout: this.timeout,
            });

            const data = response.data;

            // Cache the response
            if (useCache) {
                cacheService.set(cacheKey, data, config.cache.ttl);
            }

            return data;
        } catch (error) {
            console.error(`[API Error] ${endpoint}:`, error.message);

            if (error.response) {
                // API returned error response
                throw new Error(`API Error: ${error.response.status} - ${error.response.statusText}`);
            } else if (error.request) {
                // Request made but no response
                throw new Error('API Error: No response received from server');
            } else {
                // Error setting up request
                throw new Error(`API Error: ${error.message}`);
            }
        }
    }

    /**
     * Get tracking data
     */
    async getTracking(params = {}) {
        return this.get('/v1/tracking', params);
    }

    /**
     * Get candidate details
     */
    async getCandidates(candidateIds) {
        if (!candidateIds || candidateIds.length === 0) {
            return [];
        }

        // Convert array to comma-separated string
        const ids = Array.isArray(candidateIds) ? candidateIds.join(',') : candidateIds;

        return this.get('/v1/candidates', { id: ids });
    }

    /**
     * Get jobs
     */
    async getJobs(params = {}) {
        return this.get('/v1/jobs', params);
    }

    /**
     * Get tracking audits (if needed)
     */
    async getTrackingAudits(params = {}) {
        return this.get('/v1/trackingAudits', params);
    }
}

module.exports = new RHClient();
