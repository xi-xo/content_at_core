import { scriptTimeCalculator } from "../../utils/scriptTimeCalculator.js";


class Task{
    static STATUS = {complete: 'completed', failed: 'failed', pending: 'pending', retrying: 'retrying', running: 'running'}
    static PRIORITY = {1: 1, 2: 2, 3: 3}
    constructor(id, topic, time, status, priority ) {
        this.id = id;
        this.topic = topic;
        this.time = time;
        this.status = 'pending';
        this.priority = priority;
    }

    describe() {
        return {
            id: this.id, 
            topic: this.topic, 
            time: this.time, 
            status: this.status,
            priority: this.priority
        }
    }

    async run(onComplete) {
        const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms)) 
        this.status = 'running'
        console.log(this.status);
        
        await wait(scriptTimeCalculator(this.time))
        this.status = 'completed'
        console.log(this.status);
        
        onComplete()
    }
}


export { Task }