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

const fetchUserPriority = (priority) => {
    const userPriorityTask = priorityOrganiser(priority);
    return userPriorityTask;
}

const createNewTask = ({topic, time, priority}) => {
    if (!topic || !time) return 'input is missing'
    const id = createUserId()
    const status = 'pending'
    const userPriority = fetchUserPriority(priority)
    const task = new Task(id, topic, time, status, userPriority)
    return task;
}


const queue = new TaskQueue();


const addTaskToQueue = (queue, {topic, time, priority}) => {
    const task = createNewTask({topic, time, priority});
    queue.addTask(task)
    return task;
}

const scheduler = startScheduler(queue)








