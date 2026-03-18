import { Queue } from 'bullmq';

export const gameQueue = new Queue('game', {
  connection: {
    host: 'localhost',
    port: 6379,
  },
});
