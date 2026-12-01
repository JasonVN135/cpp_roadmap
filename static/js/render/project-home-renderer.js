/**
 * Create the entire Project Card Element
 * 
 * @param {*} manager The manager to retrieve specific data
 * @param {*} project The project to create a card on
 * @returns The HTML element for the entire project card
 */
export function createProjectCard(manager, project) {
    const projectElement = document.createElement("article");
    projectElement.classList = "project-card";
    projectElement.id = "project-" + project.id;

    projectElement.appendChild(createProjectCardHeader(project));
    projectElement.appendChild(createProjectCardContent(manager, project));
    
    return projectElement;
}

/**
 * Create the entire project header
 * 
 * @param {*} project The project element
 * @returns The HTML element for the header
 */
function createProjectCardHeader(project) {
    const projectHeader = document.createElement("header");
    projectHeader.className = "project-card__header";

    const projectTitle = document.createElement("h3");
    projectTitle.className = "project-card__title";
    if (project.id <= 9) {
        projectTitle.innerHTML = `Project 0${project.id} - ${project.name}`;
    }
    else {
        projectTitle.innerHTML = `Project ${project.id} - ${project.name}`;
    }
    projectHeader.appendChild(projectTitle);
    
    const projectStatus = document.createElement("span");
    projectStatus.className = "project-card__status";
    if (project.status === "Complete") {
        projectStatus.classList.add("project-card__status--complete");
        projectStatus.innerHTML = "Complete";
    } else if (project.status === "In Progress") {
        projectStatus.classList.add("project-card__status--in-progress");
        projectStatus.innerHTML = "In Progress";
    } else {
        projectStatus.classList.add("project-card__status--not-started");
        projectStatus.innerHTML = "Not Started";
    }
    projectHeader.appendChild(projectStatus);

    return projectHeader;
}

function createProjectCardContent(manager, project) {
    const projectContent = document.createElement("div");
    projectContent.className = "project-card__content";

    projectContent.appendChild(_createSubtitle(manager, project));
    projectContent.appendChild(_createDescription(project));
    projectContent.appendChild(_createProgress(project));

    return projectContent;

}

/**
 * Create the subtitle element for the project content
 * 
 * @param {*} manager The Manager instance to retrieve Phase data
 * @param {*} project The Project instance
 * @returns The subtitle element for the project content
 */
function _createSubtitle(manager, project) {
    const subtitle = document.createElement("p");
    subtitle.className = "project-card__subtitle";

    // Retrieve phase here.
    const phaseData = manager.phases[project.phase];
    subtitle.innerHTML = phaseData.name;

    return subtitle;
}

/**
 * Create the description element for the project content
 * 
 * @param {*} project The project instance to retrieve the description from
 * @returns The description element for the project content
 */
function _createDescription(project) {
    const description = document.createElement("p");
    description.className = "project-card__description";
    description.innerHTML = project.objective;

    return description
}

function _createProgress(project) {
    const section = document.createElement("section");
    section.ariaLabel = "Project progress";
    section.className = "project-card__progress";

    const progressHeading = document.createElement("div");
    progressHeading.className = "project-card__progress-heading";
    progressHeading.innerHTML = "<label>Overall Progress</label>";
    section.appendChild(progressHeading);

    const requirementSpan = document.createElement("span");
    const requirementCount = project.getRequirementCount();
    const requirementsCompleted = 0;
    requirementSpan.innerHTML = `${requirementsCompleted} / ${requirementCount}`;
    progressHeading.appendChild(requirementSpan);
    
    section.appendChild(progressHeading);
    return section;
}