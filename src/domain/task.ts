import { scriptTimeCalculator } from "../../utils/scriptTimeCalculator.js";


class Task{
    id: string;
    topic: string;
    time: number;
    status: string;
    priority: string;
    static STATUS = {complete: 'completed', failed: 'failed', pending: 'pending', retrying: 'retrying', running: 'running'}
    static PRIORITY = {1: 'high', 2: 'medium', 3: 'low'}
    constructor(id: string, topic: string, time: number, status: string, priority: string) {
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

    async run(onComplete: () => void) {
        const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)) 
        this.status = 'running'
        console.log(this.status);
        
        await wait(scriptTimeCalculator(this.time))
        this.status = 'completed'        
        onComplete()
    }
}


export { Task }