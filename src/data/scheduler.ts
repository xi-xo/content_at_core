
export const startScheduler = async (queue: any) => {
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    let activeTaskCount = 0;
    
    while (true) {
        if (activeTaskCount < 5){
        } else {
            await wait(100);
            continue;
        }
        const nextTask = queue.nextTask()
        if (nextTask !== null) {
            activeTaskCount++
            nextTask.run(() => {
                activeTaskCount--
            })
        } else {
            await wait(100)
            continue;
        };
        
    }
}
