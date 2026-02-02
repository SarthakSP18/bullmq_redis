import { Queue } from "bullmq";

const notificationQueue = new Queue("email-queue");

async function name() {
    const res = await notificationQueue.add("email to sp",{
        email:"sarthak@gmail.com",
        subject:"hello from bullmq",
        body:"all is well"
    });
    console.log("Job added to queue ",res.id);
    
}
name();