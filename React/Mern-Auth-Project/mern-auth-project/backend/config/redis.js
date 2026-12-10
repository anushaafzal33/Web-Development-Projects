const redis = require("redis");

const rawRedisUrl = process.env.REDIS_URL;
let redisUrl = rawRedisUrl
    ? rawRedisUrl.trim().replace(/^['"]|['"]$/g, "")
    : "";

const redisClient = redis.createClient({
    url: redisUrl,
    socket: {
        reconnectStrategy: (retries, cause) => {
            if (cause && typeof cause.message === "string") {
                if (cause.message.includes("WRONGPASS")) return false;
                if (cause.message.includes("tls_get_more_records")) return false;
            }
            return Math.min(retries * 100, 3000);
        }
    }
});

redisClient.on("error", (err) => {
    console.error("Redis Client Error:", err.message);
});

const connectRedis = async () => 
{
    if (!redisUrl) {
        console.error("REDIS_URL is missing in environment variables");
        return;
    }

    try {
        await redisClient.connect();
        console.log("Connected to Redis successfully");
    } catch (err) {
        if (err && typeof err.message === "string") {
            if (err.message.includes("WRONGPASS")) {
                console.error("Redis auth failed: check REDIS_URL username/password in backend/.env");
                return;
            }
            if (err.message.includes("tls_get_more_records")) {
                console.error("Redis protocol mismatch: use redis:// for non-TLS port or rediss:// for TLS port");
                return;
            }
        }
        console.error("Failed to connect to Redis", err);
    }
}

module.exports = { redisClient, connectRedis };
