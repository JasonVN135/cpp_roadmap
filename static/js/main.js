import Manager from './classes/manager.js';
import { renderDashboard } from './render/dashboard-renderer.js';

import {
    initializeProjectHomeController,
    resetDisplays
} from "./controllers/project-home-controller.js";

import {
    createProjectCard
} from "./render/project-home-renderer.js";



document.addEventListener("DOMContentLoaded", function() {
    main();
})

/**
 * Main function. Is called whenever the page is refreshed.
 */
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

        // Link Reset Data button
        const resetButton = document.getElementById("reset-button");
        resetButton.addEventListener("click", resetData);
    }

    initializeProjectHomeController(manager);

} 

/**
 * Load the manager and calls it to be initialized
 * 
 * @returns The manager object
 */
async function loadManager() {
    const manager = Manager.getInstance();
    await manager.initialize();

    return manager;
}

/**
 * Render the home page by populating all of the project cards.
 * 
 * @param {Manager} manager 
 */
function renderHomePage(manager) {
    const projectListDiv = document.querySelector(".projects__list");
    
    manager.projects.forEach(project => {
        projectListDiv.appendChild(createProjectCard(manager, project));
    });
}

async function resetData() {
    console.log("RESETING DATA");
    const manager = Manager.getInstance();
    await manager.resetData();
    console.log(manager);
    resetDisplays(manager);
}