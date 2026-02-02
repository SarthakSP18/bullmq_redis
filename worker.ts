import { Worker } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis({
    host: "127.0.0.1",
    port: 6379,
    maxRetriesPerRequest: null,

});

const sendEmail = () =>
    new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 5 * 1000);
    });

const worker = new Worker(
    "email-queue",
    async (job) => {
        console.log(`Message Received ${job.id}`);
        console.log("Processing Message");
        console.log(`Sending Email to ${job.data.email}`);

        await sendEmail();

        console.log("Email Sent");
    },
    { connection }
);
