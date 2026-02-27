import { Injectable } from '@nestjs/common';
import { createClient } from 'redis';
import * as moment from 'moment';
import Redis from 'ioredis';

@Injectable()
export class RedisService {
    private publisher;
    private subscriber;
    private client: Redis;

    constructor() {
        this.publisher = createClient({ url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}` });
        this.subscriber = createClient({ url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}` });

        this.publisher.connect();
        this.subscriber.connect();
        this.client = new Redis(`redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`);
    }

    async publish(channel: string, message: any) {
        await this.publisher.publish(channel, JSON.stringify(message));
    }

    async subscribe(channel: string, callback: (message: any) => void) {
        await this.subscriber.subscribe(channel, message => {
            callback(JSON.parse(message));
        });
    }

    async generateOrderNumber(type: string): Promise<string> {
        const dateStr = moment().format('YYYYMMDD');
        const key = `order_number_${type}:${dateStr}`;
        const counter = await this.client.incr(key);
        // Set expiry 24h nếu lần đầu tạo key
        if (counter === 1) {
            await this.client.expire(key, 86400); // 1 ngày
        }

        const padded = String(counter).padStart(3, '0');
        return `${type}-${dateStr}-${padded}`;
    }

    
}
