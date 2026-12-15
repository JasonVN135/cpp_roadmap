import {
    populateTaskTab,
} from "./page/project-tasks-renderer.js";


export function renderProjectPageContent(manager, project) {
    _renderHeading(manager, project);

    /* Individual Pages */
    populateTaskTab(manager, project);
}

/**
 * 
 * @param {Manager} manager 
 * @param {*} project 
 */
function _renderHeading(manager, project) {
    // Project Id
    const header = document.querySelector(".page-header");

    const projectIdElement = header.querySelector(".page-header__project-id");
    projectIdElement.innerHTML = (project.id <= 9) ? `PROJECT 0${project.id}` : `PROJECT ${project.id}`;

    // Phase
    const phaseElement = header.querySelector(".page-header__phase");
    const phaseData = manager.getPhase(project.phase);
    phaseElement.innerHTML = phaseData.name;

    // Status
    const status = header.querySelector(".page-header__status");
    status.className = "page-header__status status-badge";
    if (project.status === "Complete") {
        status.classList.add("status-badge--complete");
        status.innerHTML = "Complete";
    } else if (project.status === "In Progress") {
        status.classList.add("status-badge--in-progress");
        status.innerHTML = "In Progress";
    } else {
        status.classList.add("status-badge--not-started");
        status.innerHTML = "Not Started";
    }

    // Name
    const title = header.querySelector(".page-header__title");
    title.innerHTML = project.name;

    // Description
    const description = header.querySelector(".page-header__description");
    description.innerHTML = project.objective;

}
