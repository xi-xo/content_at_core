class TaskQueue {
    tasksBucketAdmin1: any[];
    tasksBucketPremium2: any[];
    tasksBucketFree3: any[];
    constructor() {
        this.tasksBucketAdmin1 = []
        this.tasksBucketPremium2 = []
        this.tasksBucketFree3 = []
    }

    addTask(task: any) {
        const priority = task.priority
        switch (priority) {
            case "admin": {
                this.tasksBucketAdmin1.push(task);
                return 'Task has been added to tasksBucketAdmin1'
                break;
            }
            case "premium": {
                this.tasksBucketPremium2.push(task);
                return 'Task has been added to tasksBucketPremium2'
                break;
            }
            case "free": {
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

export { TaskQueue }