import { scriptTimeCalculator } from "./utils/scriptTimeCalculator.js";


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

class TaskQueue {
    constructor() {
        this.tasksBucketAdmin1 = []
        this.tasksBucketPremium2 = []
        this.tasksBucketFree3 = []
    }

    addTask(task) {
        const priority = task.priority
        switch (priority) {
            case 1: {
                this.tasksBucketAdmin1.push(task);
                return 'Task has been added to tasksBucketAdmin1'
                break;
            }
            case 2: {
                this.tasksBucketPremium2.push(task);
                return 'Task has been added to tasksBucketPremium2'
                break;
            }
            case 3: {
                this.tasksBucketFree3.push(task);
                return 'Task has been added to tasksBucketFree3'
                break;
            }
        }
        return priority;
    }

    nextTask() {
        if (this.tasksBucketAdmin1.length === 0) {
        } else {
            return this.tasksBucketAdmin1.pop();
        }
        if (this.tasksBucketPremium2.length === 0) {
        } else {
            return this.tasksBucketPremium2.pop();
        }
        if (this.tasksBucketFree3.length === 0) {
        } else {
            return this.tasksBucketFree3.pop();
        }
        
        return null;
    }

    hasTask() {
        return this.tasksBucketAdmin1.length > 0;
    }
}

export { Task, TaskQueue }