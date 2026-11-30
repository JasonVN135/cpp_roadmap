import Manager from './manager.js';

document.addEventListener("DOMContentLoaded", function() {
    // Remove this line if you want persistent data instead of fresh data from json everytime
    localStorage.removeItem("managerState");
    loadManager();
})


async function loadManager() {
    const manager = Manager.getInstance();
    await manager.initialize();

    console.log(manager.projects);
}
