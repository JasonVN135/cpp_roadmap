import Manager from './manager.js';

document.addEventListener("DOMContentLoaded", function() {
    loadManager();
})


async function loadManager() {
    const manager = Manager.getInstance();
    await manager.initialize();

    console.log(manager.projects);
}
