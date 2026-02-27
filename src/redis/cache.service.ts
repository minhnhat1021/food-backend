import Redis from 'ioredis';

export class CacheService {
    private client: Redis;

    constructor() {
        this.client = new Redis(`redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`);
    }

    /**
     * ✅ Set dữ liệu vào cache
     * @param key
     * @param value
     * @param ttl
     */
    async set(key: string, value: any, ttl?: number): Promise<void> {
        const data = JSON.stringify(value);
        if (ttl) {
            await this.client.set(`${key}`, data, 'EX', ttl);
        } else {
            await this.client.set(`${key}`, data);
        }
    }

    /**
     * ✅ Lấy dữ liệu từ cache
     * @param key
     */
    async get<T>(key: string): Promise<T | null> {
        const data = await this.client.get(`${key}`);
        return data ? JSON.parse(data) : null;
    }

    async getKeysByPattern(pattern: string): Promise<string[]> {
        const keys: string[] = [];
        const iter = await this.client.keys(`${pattern}`);
        for (const key of iter) {
            keys.push(key);
        }

        return keys;
    }

    /**
     * ✅ Lấy dữ liệu từ cache
     * @param  parent_key
     */
    async getDataByParentKey<T>(parent_key: string): Promise<T[]> {
        const parent_keys = await this.getKeysByPattern(`${parent_key}:*`);
        if (parent_key.length === 0) return [];
        const data: T[] = [];
        for (const key of parent_keys) {
            data.push(await this.get<T>(key));
        }
        return data;
    }

    /**
     * ✅ Xóa 1 key khỏi cache
     * @param key
     */
    async del(key: string): Promise<number> {
        return await this.client.del(`${key}`);
    }

    /**
     * ✅ Xóa toàn bộ cache (cẩn thận khi dùng)
     */
    async clear(): Promise<string> {
        return await this.client.flushall();
    }

    /**
     * ✅ Kiểm tra key có tồn tại hay không
     * @param key
     * @returns boolean
     */
    async exists(key: string): Promise<boolean> {
        const result = await this.client.exists(`${key}`);
        return result === 1;
    }

    /**
     * ✅ Đếm số lượng keys trong Redis
     */
    async countKeys(): Promise<number> {
        return (await this.client.keys('*')).length;
    }
}
