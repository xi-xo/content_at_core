import { Task, TaskQueue } from './task.js';
import { monotonicFactory } from 'ulid';
import { priorityOrganiser } from './utils/priorityOrganiser.js';
import { startScheduler } from './scheduler.js';

export const createUserId = () => {
    const ulid = monotonicFactory();
    const id = ulid();
    return id;
}

export const fetchUserPriority = (priority) => {
    const userPriorityTask = priorityOrganiser(priority);
    return userPriorityTask;
}

export const createNewTask = ({topic, time, priority}) => {
    if (!topic || !time) return 'input is missing'
    const id = createUserId()
    const status = 'pending'
    const userPriority = fetchUserPriority(priority)
    const task = new Task(id, topic, time, status, userPriority)
    return task;
}


export const createQueue = () => {
    const queue = new TaskQueue();
    return queue;
}

const queue = createQueue();



export const addTaskToQueue = (queue, {topic, time, priority}) => {
    const task = createNewTask({topic, time, priority});
    queue.addTask(task)
    return task;
}

const scheduler = startScheduler(queue)








