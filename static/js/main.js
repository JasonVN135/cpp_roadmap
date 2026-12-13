import Manager from './classes/manager.js';
import { renderDashboard } from './render/home-dashboard-renderer.js';

import {
    initializeProjectHomeController,
    resetDisplays
} from "./controllers/home-project-controller.js";

import {
    setToggleSidebarButton
} from "./controllers/page-sidebar-controller.js";

import {
    onContentTabsClick
} from "./controllers/page-tabs-controller.js"


import {
    createProjectCard
} from "./render/home-project-renderer.js";

import {
    createProjectNavCard
} from "./render/project-sidebar-renderer.js";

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
        initializeProjectHomeController(manager);
    }
    else if (page === "project") {
        const params = new URLSearchParams(window.location.search);
        const projectId = Number(params.get("id"));
        renderProjectPage(manager, projectId);
        setToggleSidebarButton();
        onContentTabsClick();
    }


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

function renderProjectPage(manager, projectId) {
    const projectSidebar = document.querySelector(".project-sidebar");

    manager.projects.forEach(project => {
        projectSidebar.appendChild(createProjectNavCard(manager, project));
    })



}

async function resetData() {
    console.log("RESETING DATA");
    const manager = Manager.getInstance();
    await manager.resetData();
    console.log(manager);
    resetDisplays(manager);
}