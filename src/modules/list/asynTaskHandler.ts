async function asyncTaskHandler(task, limit = 3) {
    const results = [];
    taskExectuting = new Set();

    for (let i = 0; i < task.length; i++) {
        const promise = Promise.resolve().then(() => { tasks[i] })
            .then((result) => {
                results[i] = result;

            });

        executing.add(promise);

        if (executing.size >= limit) {
            await Promise.race(executing);
        }
    }

    await Promise.allSettled(taskExectuting);
    return results;
}