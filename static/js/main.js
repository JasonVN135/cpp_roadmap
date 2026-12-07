import Manager from './classes/manager.js';
import { renderDashboard } from './render/dashboard-renderer.js';

import {
    initializeProjectHomeController
} from "./controllers/project-home-controller.js";

import {
    createProjectCard
} from "./render/project-home-renderer.js";



//document.addEventListener("DOMContentLoaded", function() {
    // Remove this line if you want persistent data instead of fresh data from json everytime
//    localStorage.removeItem("managerState");
//    loadManager();
//})

async function main() {
    const manager = await loadManager();
    const page = document.body.dataset.page;
    if (page === "home") {
        renderHomePage(manager);
        manager.addEventListener("change", () => {
            renderDashboard(manager);
        })

        // Initial dashboard render
        renderDashboard(manager);
    }

    initializeProjectHomeController(manager);

} 


async function loadManager() {
    const manager = Manager.getInstance();
    await manager.initialize();

    return manager;
}

function renderHomePage(manager) {
    const projectListDiv = document.querySelector(".projects__list");
    
    manager.projects.forEach(project => {
        projectListDiv.appendChild(createProjectCard(manager, project));
    });
}

localStorage.removeItem("managerState");
main();