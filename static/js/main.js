import Manager from './classes/manager.js';

import {
    initializeProjectHomeController
} from "./controllers/home-project-controller.js";

import {
    initializeProjectPageController
} from "./controllers/page-controller.js";

import {
    createProjectCard
} from "./render/home-project-renderer.js";

import {
    createProjectNavCard
} from "./render/project-sidebar-renderer.js";

import {
    renderProjectPageContent
} from "./render/project-page-renderer.js";

document.addEventListener("DOMContentLoaded", function() {
    main();
})

import DashboardUI from './components/dashboard-ui.js';
import ProjectCardUI from './components/project-card-ui.js'

/**
 * Main function. Is called whenever the page is refreshed.
 */
async function main() {
    const manager = await loadManager();
    const page = document.body.dataset.page;
    if (page === "home") {
        const dashboardElement = document.querySelector(".dashboard");
        const dashboardUI = new DashboardUI(manager, dashboardElement);
        const projectCardUIs = loadProjectCards(manager);
        
        manager.addEventListener("change", () => {
            dashboardUI.update();
        })

        // Initial dashboard render
        dashboardUI.update();

        // Link Reset Data button
        const resetButton = document.getElementById("reset-button");
        resetButton.addEventListener("click", () => {
            resetData(dashboardUI, projectCardUIs);
        });
        const cardsOnly = Object.values(projectCardUIs);
        initializeProjectHomeController(dashboardUI, cardsOnly);


    }
    else if (page === "project") {
        const params = new URLSearchParams(window.location.search);
        const projectId = Number(params.get("id"));
        renderProjectPage(manager, projectId);
        setSidebarScrollPosition(projectId);
        initializeProjectPageController(manager, projectId);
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
function loadProjectCards(manager) {
    const projectCardUIs = {};
    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(projectArticle => {
        const projectId = projectArticle.dataset.projectId;
        const projectData = manager.getProject(projectId);
        projectCardUIs[projectId] = new ProjectCardUI(manager, projectData, projectArticle);
    })

    return projectCardUIs;

}

/**
 * 
 * @param {Manager} manager 
 * @param {*} projectId 
 */
function renderProjectPage(manager, projectId) {
    const projectSidebar = document.querySelector(".project-sidebar");

    manager.projects.forEach(project => {
        projectSidebar.appendChild(createProjectNavCard(manager, project));
    })

    const project = manager.getProject(projectId);

    renderProjectPageContent(manager, project)

}

function setSidebarScrollPosition(projectId) {
    const navCard = document.querySelector(`#project-${projectId}`);
    const sidebar = document.getElementById("sidebar");
    sidebar.scrollTop =
        navCard.offsetTop -
        sidebar.offsetTop -
        (sidebar.clientHeight / 2) +
        (navCard.clientHeight / 2);
}

async function resetData(dashboardUI, projectCardUIs) {
    const manager = Manager.getInstance();
    await manager.resetData();

    manager.projects.forEach(projectData => {
        const id = projectData.id;
        const uiElement = projectCardUIs[id];
        uiElement.project = manager.getProject(id);
        uiElement.resetDisplayedTasks();
        uiElement.update();
    })

    dashboardUI.update();

    manager.save();


}