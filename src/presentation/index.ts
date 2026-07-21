// Entry point for the presentation layer 
// responsible for creating tasks, enqueueing them, and starting the scheduler.


import { Task } from '../domain/task.js';
import { TaskQueue } from '../service/taskQueue.js';
import { monotonicFactory } from 'ulid';
import { priorityOrganiser } from '../../utils/priorityOrganiser.js';
import { startScheduler } from '../data/scheduler.js';

const createUserId = () => {
    const ulid = monotonicFactory();
    const id = ulid();    
    return id;
}

const fetchUserPriority = (priority: string) => {
    const userPriorityTask = priorityOrganiser(priority);
    return userPriorityTask;
}

const createNewTask = (topic: string, time: number, priority: string) => {
    if (!topic || !time) return 'input is missing'
    const id = createUserId()
    const status = 'pending'
    const userPriority = fetchUserPriority(priority)
    const task = new Task(id, topic, time, status, userPriority)
    return task;
}


const queue = new TaskQueue();


const addTaskToQueue = (queue: any, topic: string, time: number, priority: string) => {
    const task = createNewTask(topic, time, priority);
    queue.addTask(task)
    return task;
}

const scheduler = startScheduler(queue)





