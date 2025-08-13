const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-17118.c100.us-east-1-4.ec2.redns.redis-cloud.com',
        port: 17118
    }
});

redisClient.on('connect', () => {
    console.log('Redis Connected');
});

redisClient.on('error', (err) => {
    console.error('Redis Client Error', err);
});

module.exports = redisClient;

